# Market research files

One file per researched market, written by the `market-researcher` agent:
`india/<item-id>.md` and `uae/<item-id>.md`. Every fact line carries its source URL and date.
Posts link back to their file in an HTML comment (`<!-- research: … -->`), and the quality gate
refuses a post whose research file has fewer than 8 sourced facts. Keep these files: later
posts, refreshes and area pages reuse them.
