---
title: Searching SharePoint
description: A short cheat sheet of SharePoint search properties and operators, with four worked examples for finding documents and folders.
order: 3
updated: 2026-12-05
---

Microsoft hides the power of SharePoint search. Like Google, it has many keywords (Microsoft calls them "properties") and operators that narrow what a SharePoint site shows you. Microsoft has a [detailed guide](https://learn.microsoft.com/en-us/windows/win32/lwef/-search-2x-wds-aqsreference) but no condensed cheat sheet, so I made one. It is much shorter than Microsoft's full list, and focuses on searching for and within documents on a site, though the search works more generally.

<p class="note">Outlook search uses the same technology with some different terms. Here is an incomplete but useful <a href="https://cheatography.com/oskretc/cheat-sheets/outlook-search/" target="_blank" rel="noopener">cheat sheet for Outlook</a>. In Outlook you can also click the down arrow in the search box for Advanced search.</p>

## The cheat sheet

<iframe src="https://docs.google.com/spreadsheets/d/1Jal1qSBdlaaQe1roE_dlRGU-uoXcJXm0z2k8qpBS6-A/htmlembed?gid=284799016" height="520" loading="lazy" title="SharePoint search cheat sheet"></iframe>

<p class="note"><a href="https://docs.google.com/spreadsheets/d/1Jal1qSBdlaaQe1roE_dlRGU-uoXcJXm0z2k8qpBS6-A/" target="_blank" rel="noopener">Open the cheat sheet in Google Sheets</a></p>

## Four examples

Each example finds documents about a *smoking policy*, and assumes you have access to a SharePoint site with policy documents on it.

| # | To find | Search for |
| --- | --- | --- |
| 1 | Documents **and** folders whose names contain **either** "smoking" or "policy" (this returns every match for either word) | `(Title:smoking) OR (Title:policy)` |
| 2 | Documents or folders whose names contain **both** words, in any order | `(Title:smoking) AND (Title:policy)` |
| 3 | Documents whose name **or** content has both words within 3 words of each other, "smoking" first | `smoking ONEAR(3) policy` |
| 4 | **Only folders** with both words within 3 words of each other, "smoking" first | `smoking ONEAR(3) policy spcontenttype:folder` |

<div class="callout"><p><strong>Let AI write the search.</strong> Since late 2024, I've found Google Gemini, Perplexity and Microsoft Copilot useful for the exact syntax of searches like these. For instance, this prompt to Perplexity produces a cheat sheet like the one above: <em>"Give me a tabular cheat sheet for searching SharePoint."</em></p></div>
