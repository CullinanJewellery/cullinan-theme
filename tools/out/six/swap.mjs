// add new pictures, link the variants, check, keep the same order, then remove the old ones
import {gql,ok} from './gql.mjs';import {readFileSync,writeFileSync} from 'node:fs';import {basename} from 'node:path';
const h=process.argv[2],plan=JSON.parse(readFileSync('plan.json'))[h],B=JSON.parse(readFileSync('before-swap-2027-01-02.json'))[h],P=B.id,S=ms=>new Promise(r=>setTimeout(r,ms));
const media=()=>gql('query($p:ID!){product(id:$p){media(first:120){nodes{id alt status ... on MediaImage{image{url width}}}}}}',{p:P}).product.media.nodes;
const vars=()=>{const o=[];let c=null;do{const r=gql('query($p:ID!,$c:String){product(id:$p){variants(first:200,after:$c){pageInfo{hasNextPage endCursor} nodes{id title media(first:3){nodes{id}}}}}}',{p:P,c}).product.variants;o.push(...r.nodes);c=r.pageInfo.hasNextPage?r.pageInfo.endCursor:null}while(c);return o};
const was=media(),v0=vars();if(was.length!==B.media.nodes.length||was.some((m,i)=>m.id!==B.media.nodes[i].id))throw new Error('product changed, stopped');
writeFileSync(`variants-before-${h}.json`,JSON.stringify(v0));
const st=ok(gql('mutation($i:[StagedUploadInput!]!){stagedUploadsCreate(input:$i){stagedTargets{url resourceUrl parameters{name value}} userErrors{message}}}',{i:plan.map(x=>({resource:'IMAGE',filename:basename(x.file),mimeType:'image/jpeg',httpMethod:'POST'}))}).stagedUploadsCreate).stagedTargets;
await Promise.all(st.map(async(t,i)=>{const f=new FormData();for(const x of t.parameters)f.append(x.name,x.value);f.append('file',new Blob([readFileSync(plan[i].file)],{type:'image/jpeg'}),basename(plan[i].file));const r=await fetch(t.url,{method:'POST',body:f});if(!r.ok)throw new Error('upload '+r.status)}));
const made=ok(gql('mutation($p:ID!,$m:[CreateMediaInput!]!){productCreateMedia(productId:$p,media:$m){media{id} mediaUserErrors{message}}}',{p:P,m:st.map((t,i)=>({originalSource:t.resourceUrl,alt:plan[i].alt,mediaContentType:'IMAGE'}))}).productCreateMedia,'new ').media.map(m=>m.id);
if(made.length!==plan.length)throw new Error('count');const map=Object.fromEntries(plan.map((x,i)=>[x.id,made[i]]));writeFileSync(`map-${h}.json`,JSON.stringify(map));
for(let i=0;;i++){const n=media().filter(m=>made.includes(m.id));if(n.length===made.length&&n.every(m=>m.status==='READY'))break;if(i>20||n.some(m=>m.status==='FAILED'))throw new Error('not ready');await S(2500)}
const up=v0.filter(v=>map[v.media.nodes[0]?.id]).map(v=>({id:v.id,mediaId:map[v.media.nodes[0].id]}));
for(let i=0;i<up.length;i+=100)ok(gql('mutation($p:ID!,$v:[ProductVariantsBulkInput!]!){productVariantsBulkUpdate(productId:$p,variants:$v){userErrors{message}}}',{p:P,v:up.slice(i,i+100)}).productVariantsBulkUpdate,'variants ');
const v1=vars(),want=id=>map[id]??id;if(!v0.every((v,i)=>v1[i].id===v.id&&v1[i].media.nodes[0]?.id===want(v.media.nodes[0]?.id)))throw new Error('links wrong, old pictures kept');
const z=gql('query($p:ID!){product(id:$p){metafield(namespace:"custom",key:"photo_zoom"){value type}}}',{p:P}).product.metafield,j=JSON.parse(z.value),num=x=>x.split('/').pop(),M={};let ch=0;
for(const k in j.m||{}){const n=map['gid://shopify/MediaImage/'+k];M[n?(ch++,num(n)):k]=j.m[k]}
if(ch){j.m=M;ok(gql('mutation($m:[MetafieldsSetInput!]!){metafieldsSet(metafields:$m){userErrors{message}}}',{m:[{ownerId:P,namespace:'custom',key:'photo_zoom',type:z.type,value:JSON.stringify(j)}]}).metafieldsSet,'zoom ')}
ok(gql('mutation($p:ID!,$m:[ID!]!){productDeleteMedia(productId:$p,mediaIds:$m){deletedMediaIds mediaUserErrors{message}}}',{p:P,m:plan.map(x=>x.id)}).productDeleteMedia,'old ');
const order=was.map(m=>want(m.id));
ok(gql('mutation($p:ID!,$m:[MoveInput!]!){productReorderMedia(id:$p,moves:$m){mediaUserErrors{message}}}',{p:P,m:order.map((id,i)=>({id,newPosition:String(i)}))}).productReorderMedia,'order ');
let n;for(let i=0;i<15;i++){await S(2000);n=media();if(n.length===order.length&&n.every((m,i)=>m.id===order[i]))break}
const good=n.length===order.length&&n.every((m,i)=>m.id===order[i]&&m.alt===was[i].alt&&m.status==='READY'),v2=vars();
const g2=v0.every((v,i)=>v2[i].media.nodes[0]?.id===want(v.media.nodes[0]?.id));
writeFileSync(`after-${h}.json`,JSON.stringify({media:n,variants:v2},null,1));console.log(h,'pictures',n.length,'order',good,'| variants',v2.length,'linked',up.length,'ok',g2,'| zoom keys',ch);
