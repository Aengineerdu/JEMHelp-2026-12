---
title: "Excel: Learning and Data Handling"
description: The best free resources for learning Excel basics, and a guide to the features that make working with data easier, from tables and lookups to pivot tables and Copilot.
order: 2
updated: 2026-12-05
---

## Learning the basics

I've reviewed the resources below and recommend them for learning the basics of Excel.

- At this level the version of Excel hardly matters, at least on a PC. The basics are much the same, though menu items may move between versions.
- I can't vouch for the Mac version, but it should be much the same, since workbooks move freely between PC and Mac.
- **Ask an AI.** Since late 2024 I've found Google Gemini, Perplexity and Microsoft Copilot often quicker and more useful than a web search. A [Google search](https://www.google.com/search?q=excel+%28basic+OR+beginner%29+tutorial) still works well too; its top results are very good.

### Mostly text

- **[Excel from LearnFree (formerly GCF Learn)](https://www.learnfree.org/series/excel-foundations): very good.** A well-considered, clear mix of video and text. My first recommendation for getting started with Excel or reviewing it.
- **[Excel Easy](https://www.excel-easy.com):** good explanations of the parts and pieces, though it doesn't start from the very beginning. Great depth if you want advanced material.
- **[Guru99: Introduction to Excel](https://www.guru99.com/introduction-to-microsoft-excel.html):** a clear explanation with some of the "why", but it dives into detail too quickly for my taste.

### Mostly video

- **[Excel Basics Tutorial](https://www.youtube.com/watch?v=rwbho0CgEAE)** (21:46), from Technology for Teachers and Students. Well done, and notes that templates exist, which can be very helpful. It doesn't cover number formulas. Old, but still good.
- **[Excel Formulas and Functions](https://www.youtube.com/watch?v=Jl0Qk63z2ZY)** (12:28), Kevin Stratvert. Covers many basic arithmetic formulas clearly. Most of his many videos are very good.

### LinkedIn Learning

A paid site owned by Microsoft (formerly Lynda.com). Many public libraries make it free to their patrons; otherwise it's close to $30 a month, probably not worth it given the good free material.

- **[Excel Essential Training (Microsoft 365)](https://www.linkedin.com/learning/excel-essential-training-office-365-microsoft-365)** (2 hr 17 min). A good overview by a good instructor that takes you smoothly through the basics into intermediate material. You don't need to finish it to become reasonably proficient. Its exercise files are very helpful.

## Handling data

Excel is an extraordinarily complete, versatile tool. These are the features that make working with data easier. Each has a link to Microsoft's help page (which usually includes a video) and to other helpful resources. *Select a topic to open it.*

<details>
<summary>Tables</summary>

- **What they are:** a collection of similar data, usually with a header naming each column. Data in a table is much easier to work with. To make one, click in a cell of your data and choose *Format as Table* on the Home tab.
- **Microsoft help:** [Overview of Excel tables](https://support.microsoft.com/en-us/office/overview-of-excel-tables-7ab0bb7d-3a9e-4b56-a3c9-6c94334e492c)
- **Reading:** [Excel Easy: Tables](https://www.excel-easy.com/data-analysis/tables.html)
- **Video:** Teacher's Tech, [7 reasons why you should use Excel tables](https://youtu.be/-alMsXBF2D4) (9:35, 2022)

</details>

<details>
<summary>Filtering and sorting</summary>

- **What it is:** showing only the rows with certain values in a column, and sorting rows up or down. A table has filtering and sorting turned on automatically.
- **Microsoft help:** [Filter data in a range or table](https://support.microsoft.com/en-us/office/filter-data-in-a-range-or-table-01832226-31b5-4568-8806-38c37dcc180e)
- **Reading:** [ExcelDemy: Sort and filter](https://www.exceldemy.com/sort-and-filter-excel/)
- **Video:** Teacher's Tech, [3 ways to filter data in Excel](https://www.youtube.com/watch?v=f7W4qIMBbBg) (7:06, 2024), including advanced techniques you probably won't need; Technology for Teachers and Students, [Sorting in Excel: basics and beyond](https://www.youtube.com/watch?v=Bm_uWOUiUFI) (7:37, 2022)

</details>

<details>
<summary>Lookups: XLOOKUP and VLOOKUP</summary>

- **What it is:** finding a value in another table (even another worksheet or workbook) by matching a value in one of your columns. You can require several matches if needed.
    - XLOOKUP is now the preferred method. It works only in Excel 2016 and later and in Microsoft 365.
    - VLOOKUP is more familiar to many and often works fine, but has problems XLOOKUP avoids.
- **Microsoft help:** [VLOOKUP](https://support.microsoft.com/en-us/office/vlookup-function-0bbc8083-26fe-4963-8ab8-93a18ad188a1), [XLOOKUP](https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929)
- **Reading:** ExcelJet on [VLOOKUP](https://exceljet.net/search?keys=vlookup&op=Search) and [XLOOKUP](https://exceljet.net/functions/xlookup-function)
- **Video:** Kevin Stratvert, [VLOOKUP in Excel](https://www.youtube.com/watch?v=xIynD1gFOLo) (5:42, 2024); KevStrat (a different channel), [XLOOKUP](https://www.youtube.com/watch?v=y5H6Yi3V4cw) (8:17, 2025)

</details>

<details>
<summary>Text formulas: LEFT, MID, RIGHT</summary>

- **What they are:** formulas that pull specific text out of a longer *string*, from the left, the middle or the right. They are a few of Excel's many text functions.
- **Microsoft help:** [LEFT](https://support.microsoft.com/en-us/office/left-function-9203d2d2-7960-479b-84c6-1ea52b99640c), [MID](https://support.microsoft.com/en-us/office/mid-function-d5f9e25c-d7d6-472e-b568-4ecb12433028), [RIGHT](https://support.microsoft.com/en-us/office/right-function-240267ee-9afa-4639-a02b-f19e1786cf2f)
- **Reading:** Ablebits on [LEFT](https://www.ablebits.com/office-addins-blog/excel-left-function/), [MID](https://www.ablebits.com/office-addins-blog/excel-mid-function/) and [RIGHT](https://www.ablebits.com/office-addins-blog/excel-right-function/)
- **Video:** Kevin Stratvert, [basic Excel functions course, from 34:52](https://youtu.be/Y8xhrUa3KH4?t=2094) (53 min, 2022)

</details>

<details>
<summary>Removing duplicates</summary>

- **What it is:** finding and removing duplicate rows, matching on all columns or only some. You can also add *helper columns* to flag possible duplicates, but that's beyond this page.
- **Microsoft help:** [Filter for unique values or remove duplicate values](https://support.microsoft.com/en-us/office/filter-for-unique-values-or-remove-duplicate-values-ccf664b0-81d6-449b-bbe1-8daaec1e83c2)
- **Reading:** Digital Trends, [How to find duplicates in Excel](https://www.digitaltrends.com/computing/how-to-find-duplicates-in-excel/#dt-heading-using-the-remove-duplicates-function) (2024)
- **Video:** Xelplus, [Three easy ways to find and remove duplicates](https://youtu.be/ADArCWLz55Y) (8:44, 2022)

</details>

<details>
<summary>Status bar statistics</summary>

- **What it is:** common statistics for whatever cells you select, shown at the bottom of the window. Right-click the status bar to choose which ones.
- **Microsoft help:** [View summary data on the status bar](https://support.microsoft.com/en-us/office/view-summary-data-on-the-status-bar-f42a3ae1-3786-4294-a433-1b36a1c17ebb)
- **Reading:** TechRepublic, [3 quick and easy ways to summarize Excel data](https://www.techrepublic.com/article/3-quick-and-easy-ways-to-summarize-excel-data/)
- **Video:** Technology for Teachers and Students, [The Excel status bar](https://www.youtube.com/watch?v=6BWviK7dYSk) (7:28, 2021)

</details>

<details>
<summary>The SUBTOTAL formula</summary>

- **What it is:** a formula that gives one of 9 statistics (count, sum, average and others) for the **visible** cells in a range, so it respects filters.
- **Microsoft help:** [SUBTOTAL function](https://support.microsoft.com/en-us/office/subtotal-function-7b027003-f060-4ade-9040-e478765b9939)
- **Reading:** ExcelJet, [SUBTOTAL function](https://exceljet.net/functions/subtotal-function)
- **Video:** Technology for Teachers and Students, [Using the Excel SUBTOTAL function](https://youtu.be/f7ITbGlYt7A) (4:56, 2024)

</details>

<details>
<summary>Pivot tables</summary>

- **What it is:** a new table that breaks down the data in your source table by the columns you choose. Very useful, and probably hard to understand at first, but worth it.
- **Microsoft help:** [Overview of PivotTables and PivotCharts](https://support.microsoft.com/en-us/office/overview-of-pivottables-and-pivotcharts-527c8fa3-02c0-445a-a2db-7794676bce96); [Create a PivotTable](https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576)
- **Reading:** [Chandoo.org pivot table tutorial](https://chandoo.org/wp/excel-pivot-tables-tutorial/) (2020)
- **Video:** Kevin Stratvert, [How to create a pivot table in Excel](https://www.youtube.com/watch?v=PdJzy956wo4) (20:48, 2023)

</details>

<details>
<summary>Making charts</summary>

- **What it is:** a visual picture of your data, in many possible types. See also chart templates, below.
- **Microsoft help:** [Create a chart from start to finish](https://support.microsoft.com/en-us/office/create-a-chart-from-start-to-finish-0baf399e-dd61-4e18-8a73-b3fd5d5680c2) (very brief, with video)
- **Reading:** [Excel Easy: Charts](https://www.excel-easy.com/data-analysis/charts.html)
- **Video:** Kevin Stratvert, [Excel charts and graphs tutorial](https://www.youtube.com/watch?v=eHtZrIb0oWY) (24:30, 2024), simplest first

</details>

<details>
<summary>Chart templates</summary>

- **What it is:** a way to save a chart you (or someone else) customized and apply it to other data. It's saved as a template file (.crtx on a PC), usually in your Templates folder automatically.
- **Microsoft help:** [Save a custom chart as a template](https://support.microsoft.com/en-us/office/save-a-custom-chart-as-a-template-259a5f9d-a9ec-4b3f-94b6-9f5e55187f2a)
- **Reading:** How-To Geek, [How to create a chart template in Excel](https://www.howtogeek.com/763415/how-to-create-a-chart-template-in-microsoft-excel/) (2021)
- **Video:** Kevin Stratvert, [Excel charts and graphs tutorial, from 12:54](https://youtu.be/eHtZrIb0oWY?t=774) (24:30, 2024)

</details>

<details>
<summary>Using Copilot with Excel</summary>

- **What it is:** Microsoft's AI, now built into all its applications. It can answer questions or carry out actions as you work. It's new and changes often. It's available only in Microsoft 365, and currently works only within tables.
- **Microsoft help:** [Get started with Copilot in Excel](https://support.microsoft.com/en-us/office/get-started-with-copilot-in-excel-d7110502-0334-4b4f-a175-a73abdfc118a)
- **Reading:** TechRadar, [Hands on: Copilot Pro for Excel](https://www.techradar.com/pro/copilot-pro-for-excel-review) (February 2025; a review, not a how-to)
- **Video:** Kevin Stratvert, [Excel Copilot tutorial](https://www.youtube.com/watch?v=KXqR6VuPBlk) (16:13, April 2025). Lots of possible uses; very much worth watching.

</details>
