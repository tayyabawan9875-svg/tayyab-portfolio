# Setting up the admin portal

The website works without these steps, but the Opinion page stays empty and the
admin portal cannot be opened. Allow about 10 minutes.

## 1 and 2. Supabase project and tables

Already done for this website's Supabase project. To repeat it in another
project, open **SQL Editor**, paste everything from
the files in `supabase/migrations`, in order, and press **Run**
once. It creates the articles, categories and author profile tables, their
access rules, and the `media` image storage.

## 3. Create your login

1. Open **Authentication > Users > Add user**. Enter your email and a strong
   password, and tick the option to confirm the email automatically.
2. Open **SQL Editor** and run this line with the same email:

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'YOUR-EMAIL';
   ```

   It should say that one row was added. Only people in this table can manage
   articles, even if somebody else manages to create an account.
3. In the **Authentication** settings, turn off new sign-ups. Nobody else needs one.

## 4. Connect the website

Copy `.env.example` to a new file named `.env.local`. Fill in the project URL
and the **publishable** key from **Settings > API Keys**. Do not use the secret
key.

On Vercel, add the same two values under **Settings > Environment Variables**,
then deploy again.

## 5. Sign in

Run `npm install` and `npm run dev`, then open
http://localhost:3000/admin/login. The **Admin** button in the website's
menu opens the same page.

## Good to know

- **Publication date:** set the first time an article is public. Editing,
  archiving, restoring, or unpublishing and publishing again never changes it.
  Only **Republish with today's date**, in the article's menu, replaces it.
- **Author:** each article has its own author name and picture. New articles start
  with the ones from the author profile.
- **Web address:** can be edited until the article is first public, then fixed,
  so links people have shared keep working.
- **Scheduling:** choose a date in Pakistan time. The article appears by itself.
- **Forgotten password:** open Supabase > SQL Editor and run this with your own
  new password (12 characters or more). Do not save the query afterwards.

  ```sql
  update auth.users
  set encrypted_password = extensions.crypt('YOUR-NEW-PASSWORD', extensions.gen_salt('bf', 10))
  where email = 'YOUR-EMAIL';
  ```
- **Opinion or Archive:** choose under **Where to post** in the editor. An article
  can be moved between the two at any time, and old links follow it.
- **The 92 earlier columns** are in the Archive and are edited like any other
  article. A copy of their original text is kept in `supabase/seed`.
