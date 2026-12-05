---
title: Power BI and Power Query
description: What Microsoft's Power Query and Power BI do for consolidating, cleaning and presenting large amounts of data, where to find them, and how to learn them.
order: 4
updated: 2025-08-24
---

Microsoft's Power BI (PBI) and Power Query (PQ) are data-handling tools. If you have large amounts of data to consolidate, clean and present, consider them.

<div class="callout clay"><p><strong>Caution:</strong> Power Query and the desktop version of Power BI (free on PCs) take hours to learn. They are not obvious if you just open them. But a developer can use Power BI Desktop to build a web report that end users <strong>can</strong> use with very little effort.</p></div>

## Power Query

Power Query gathers data from several sources, cleans it and organizes it.

- **Cleaning** includes standardizing spelling and capitalization, and more.
- **Organizing** includes merging files, eliminating duplicates, adding conditional columns and much more.

Power Query is built into **both** Excel and Power BI.

- **In Excel** it's hidden on the Data tab. The surest way to open it: *Data › Get & Transform Data › Get Data › Launch Power Query Editor*. Query results in Excel often feed pivot tables.
- **In Power BI** it's easier to find: *Queries › Transform data*.
- Confusingly, a data model built in Excel can **not** simply be moved to Power BI, even though it works the same way in both.

## Power BI

Power BI analyzes and presents data, often data prepared with Power Query inside Power BI.

- You create relationships between the tables built in Power Query, typically in a ["star" data model](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema).
- You then build a report of many [visuals](https://www.excelmojo.com/power-bi-visuals/) that analyze the data and present it as tables or charts.
- You can publish the report on the web so users (almost always paying users) can see the results and do their own analysis.
- Reports can be designed for every level of an organization, from leadership to front-line staff.

## How to learn them

- **For people using a report someone else built:** [How to use and navigate a Power BI report](https://www.youtube.com/watch?v=Sx2_kkKpmcw) (16:18, 2021), a clear guide.
- **Microsoft Learn** has many pages and videos:
    - [What is Power Query?](https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query): a good overview of what it is and where it's used
    - [Get started building with Power BI](https://learn.microsoft.com/en-us/training/modules/get-started-with-power-bi/): aimed at people building Power BI apps, but a good overview
- **Ask an AI** to explain and recommend training. I've found Gemini, Claude and Copilot very helpful.
- **How I learned:** I took [Complete Guide to Power BI for Data Analysts by Microsoft Press](https://www.linkedin.com/learning/complete-guide-to-power-bi-for-data-analysts-by-microsoft-press/learning-objectives-20269078) on [LinkedIn Learning](https://www.linkedin.com/learning). It took me about 20 hours, doing the examples. LinkedIn Learning is free through some libraries.
