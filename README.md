# BookMark Manager Website
# I made this project for an Assignment for the company Astrabit Technologies

## TECHSTACK

This website uses:
1. Nextjs
2. Supabase
3. Tailwind 

## What this Website does

This Website is a bookmark crud operations app where we can add new bookmarks and the booksmarks sync to the cloud so user can open this app in whatever device they wish and can access their bookmarks.

This Website also incorporates the use of folders which can be also nested for better bookmark organization.

## Problems Faced and what I learned by overcoming them 

1. I always have used firebase for googleauth so i had to lookup how to use supabase for authentication .Now  i know how to connect any third party provider for auth by creatig oauth client 
2. Had the issue  of bookmarks syncing in realtime across multiple instances of the website so i  had to look up how to enable realtime . Now i know we have to add pub supabase_realtime to the tables .
3. i asked ai for a landing page and it created the most generic landing page ever so i designed my own . some will say that it is very old school and not appealing , but i wanted something different and wanted to add the history of how bookmarks came to be what it is now .

## Screenshots And Gifs
1. ![alt text](/public/Screenshots/image.png)
    Homepage

2. ![alt text](/public/Screenshots/image%20copy.png)
   login page

3. ![alt text](/public/Screenshots/image%20copy%202.png)
    Dashboard

4. ![alt text](/public/Screenshots/chrome-capture-2026-02-15.gif)
   Realtime Sync