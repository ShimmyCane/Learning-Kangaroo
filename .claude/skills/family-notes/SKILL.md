---
name: family-notes
description: Use when the user asks to read, review, implement, or mark done the family's notes, or asks what notes are open. Reads the notes from the Family database, builds what they ask, and marks each note done only after its work is committed.
---

# Family notes

The family writes notes from the Settings panel. They are stored in the Family database, table `lkg_notes`, project `twvqvutrcobedvuhnzxq`. Columns that matter: `local_id`, `page`, `status` (open, done or archived), `note_text`, `note_date`, `updated_at`.

1. **Read.** Use the Supabase `execute_sql` tool. Read only: `select local_id, page, status, note_date, note_text from public.lkg_notes where status = 'open' order by updated_at desc;`. Never write to the table while reading.
2. **Plan.** For each open note, say in one line what it asks. Ask the user before building anything you cannot tell from the note. A note that says "test" or is clearly a test is listed separately, not built.
3. **Build.** Use the existing tools first: the sheet maker (`create/index.html`) already has Addition, Multi-step, Subtraction and Make tens kinds. Only add a kind when none fits (see the add-worksheet-kind skill).
4. **Check.** Run `node tools/check_sheets.js` and `node tools/check_templates.js`. Both must pass.
5. **Commit first.** Mark a note done only after its work is committed and pushed (use ship-change). Then mark it done with a new timestamp so the Settings sync picks it up:
   `update public.lkg_notes set status = 'done', updated_at = now() where local_id in ('<id>', ...) returning local_id, status;`
   Only update the ids that were built. Leave any others open.
6. **Report.** For each note: built or not, the sheet numbers, and the commit. Say what was not checked live.

Privacy: child names from the notes stay in the database and the chat. Do not copy them into any file in the repo, a commit message or a PR. Use Joey and Roo, or describe the child by role.

After a merge: mark done each note the merged change addressed, using the update in step 5. List the note ids and what each one was addressed by in the report. Leave a note open if its change is only answered in `convo/` or not built yet.
