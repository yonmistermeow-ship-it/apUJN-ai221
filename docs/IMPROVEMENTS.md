# Improvements

Only what still needs fixing, most important first. Delete an item once its fix is published.

Status: **Ready** (needs nothing from the owner), **Needs owner**, **In progress**, **Done locally** (waiting to be published).

| ID | Problem | What to do | Status |
|---|---|---|---|
| C-1 | Publishing uploads the whole repository, including `docs`, [edits.pptx](../edits.pptx), [test.html](../test.html) and `.vscode` | Change [static.yml](../.github/workflows/static.yml) to publish only website files. Do this before `docs` is pushed | Done locally |
| C-2 | After sending, the [contact form](https://www.apara.asia/contact-form.html) goes to an old address that gives a 404 | Point `_next` to `https://www.apara.asia/thank-you.html`. Still to do: send one real test message once published | Done locally |
| C-3 | `https://apara.asia` (without "www") gives a security warning, and one of its five server addresses is an old host | Remove the old address, then check that the certificate covers both names | Needs owner |
| C-4 | All six event slides on the [homepage](https://www.apara.asia/) are for past events, and no slide is clickable | Replace or remove old slides, link each slide to its event or form, and add the event name and date as real text, because slide text is tiny on phones | Needs owner |
| C-5 | Homepage slides are cut off at the sides on phones | Make slides fit the screen width | Done locally |
| C-6 | One logo on [Agencies](https://www.apara.asia/agencies.html) is missing because its file name contains `#` | Rename the file and update the page | Done locally |
| C-7 | The [About page](https://www.apara.asia/about.html) is headed "Our Network" | Change it to "About Us" | Done locally |
| C-8 | The contact form's topic menu is labelled "Allow us to contact you using the information you provided" | Label it as the topic of the enquiry. Ask the owner if a separate consent tick box is wanted | Done locally |
| C-9 | SGTech's link on [Corporate Members](https://www.apara.asia/corporate-members.html) times out without "www" | Use `https://www.sgtech.org.sg/` | Done locally |
| C-10 | Five "Visit Website" links on [Corporate Members](https://www.apara.asia/corporate-members.html) are empty, and Foolproof's web address no longer exists | Add the right addresses or remove the links | Needs owner |
| C-11 | Email links open Outlook on the web, which does not suit people who use other email. The footer link also says "APARA 2025" | Use ordinary email links and remove the year | Ready |
| C-12 | Heavy pages: [Network](https://www.apara.asia/network.html) 6.4 MB, [homepage](https://www.apara.asia/) 4.7 MB, [Activities](https://www.apara.asia/activities.html) 2.7 MB | Shrink oversized pictures, keep the originals recoverable, and load lower pictures only when needed | Ready |
| C-13 | Every page is titled "APARA Asia", with no description, link preview or sitemap | Add a title, description and preview picture for each page, plus a sitemap | Ready |
| C-14 | Homepage slides have no text descriptions, partner logos are described as "Partner 1 Logo", picture pop-ups have no close button, the phone menu button and the thank-you page icons have no names for screen readers, and white text on the red buttons is slightly too faint (4.37, needs 4.5) | Add real descriptions, names and a close button, and darken the red slightly | Ready |
| C-15 | The [privacy policy](https://www.apara.asia/privacy-policy.html) does not mention phone numbers, and points to Section 10 for contact details that are in Section 11 | Correct both, with the owner's approval of the wording | Needs owner |
| C-16 | Email settings for the domain need a check | See the private owner list | Needs owner |
| C-17 | [Activities](https://www.apara.asia/activities.html) and [Organizations](https://www.apara.asia/organizations.html) use the same top picture | Use a different picture on one of them | Needs owner |
| C-18 | Apart from the top menu and footer, the [homepage](https://www.apara.asia/) has no buttons or links, so visitors are not led anywhere | Add "Join APARA" and "See our activities" buttons at the top, and links from each section | Ready |
| C-19 | Text looks different from page to page. The site font, Roboto Flex, only loads on the homepage; [Activities](https://www.apara.asia/activities.html) and the [privacy policy](https://www.apara.asia/privacy-policy.html) use other fonts | Load one font on every page. Also drop unneeded fonts from the homepage | Ready |
| C-20 | "Current Initiatives" on [Activities](https://www.apara.asia/activities.html) shows slides dated 2 June 2021, for projects launched from 2019 to 2021. One slide appears twice, and two benefits in the membership wheel have the same text | Replace the slides with short, current text and pictures | Needs owner |
| C-21 | There is no membership page. Benefits appear only inside [a picture](https://www.apara.asia/assets/activities/apara-membership-p-1600.jpeg) that is unreadable on phones, and types, fees and steps are missing | Add a Membership page | Needs owner |
| C-22 | There is no events or news page | Add an Events and News page with upcoming and past items | Needs owner |
| C-23 | Agencies, Organizations and Corporate Members are linked only in the footer. Partner logos have no names or links, and 19 of the homepage's 20 logos are repeated on [Network](https://www.apara.asia/network.html) | Add the three pages to the menu, show fewer logos on the homepage, and name and link each partner | Ready, except partner names to confirm |
| C-24 | Long pages on phones: [Corporate Members](https://www.apara.asia/corporate-members.html) is about 14 screens, [Network](https://www.apara.asia/network.html) 10 and [About](https://www.apara.asia/about.html) 10 | Use smaller cards, two to a row | Ready |
| C-25 | Homepage slides change every 3 seconds, and the background moves constantly with no way to stop it | Slow the slides, add a pause button, and respect the visitor's "reduce motion" setting | Ready |
| C-26 | The menu does not show which page you are on | Highlight the current page | Ready |
| C-27 | The [contact page](https://www.apara.asia/contact-form.html) offers only a form. The site shows no address, registration details or copyright line, and the email address appears only in the privacy policy | Add contact details and a copyright line | Needs owner |
| C-28 | Homepage headings "Struggling With" and "Stressing Over" are unclear, and each mixes a problem and its answer | Reword as a clear problem and how APARA helps | Needs owner |
| C-29 | A wrong address shows GitHub's error page, not APARA's | Add a "page not found" page with a link home | Ready |
| C-30 | There are no visitor statistics, so nobody can tell which pages are used | Choose a privacy-friendly tool, then update the privacy policy, which says no analytics are used | Needs owner |
