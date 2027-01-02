# The four chats

One chat for one kind of work (owner, 2027-01-02). The owner types the start words in a new chat in the folder
`cullinan-theme`; Claude reads that page and the files it names, then says in a few short lines where things stand and
what it would do next. If the owner wrote a task after the start words, begin with the task.

| The owner types | Page | Work |
|---|---|---|
| **Start posts** | `docs/chats/posts.md` | pictures and videos for social media, posting, ads |
| **Start website** | `docs/chats/website.md` | the site: changes, bugs, comparing with other shops, selling better |
| **Start photos** | `docs/chats/photos.md` | product photos for the site |
| **Start 3D** | `docs/chats/3d.md` | models, print files, Blender |

**Save** (typed in any of them): update that chat's state file, write new wishes of the owner in its rules file, commit
and push, then say it is safe to close the chat.

## Rules for all four

- The owner gives the task in a few words; find the rest in the files. Ask only what the files and photos cannot answer.
- Free work that can be undone: just do it, then show it. **Ask first** before: posting or scheduling, spending money,
  installing an app, sending a message, deleting for good, publishing the theme or the store, payments, legal texts.
- Higgsfield credits: `docs/chats/posts.md` and `docs/chats/photos.md` say when they may be used.
- The chats share one folder. `git pull --rebase --autostash` before work; commit only the files you changed yourself (`git add <file>`,
  never `git add -A`); never undo or delete changes you do not know.
- Only one chat at a time may change the theme, and only one may use the mouse or the owner's Chrome.
- Work of another chat: do not start it. Tell the owner which chat it belongs to, and write it in that chat's state file.
- Simple English (Bulgarian if the owner writes Bulgarian), short. Show the picture, not only the piece's name.
- Keep the pages short: what is done is deleted from the state file (the record stays in the changelog or the log).
