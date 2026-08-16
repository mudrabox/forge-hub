# forge-hub

The public catalog for the **Forge** marketplace. Forge reads this repository to list
installable items and installs the ones you choose into your project's `.opencode/` folder.

## Layout

```
skills/<name>/SKILL.md        # an installable skill (frontmatter: name, description)
plugins/<name>/plugin.json     # an installable OpenCode plugin (manifest + entry file)
mcps/<name>/mcp.json           # an installable MCP server (opencode.json mcp config)
connectors/<name>/connector.json  # an installable connector definition
```

Each top-level folder is one **object type**. Only `skills/` is populated today;
`plugins/`, `mcps/`, and `connectors/` follow the same per-folder manifest pattern.

### Skills

A skill is a folder under `skills/` containing a `SKILL.md` with YAML frontmatter:

```yaml
---
name: my-skill            # MUST equal the folder name
description: What it does and when to use it.
---
```

Any additional files in the skill folder (scripts, templates, resources) are installed
alongside `SKILL.md`.

## Installing

From Forge: **Settings → Skills → Hub**, browse the catalog, and click **Install** on the
item you want. It is written into the current project's `.opencode/` folder. Nothing is
installed globally and nothing runs automatically — you choose what to add, per project.

## Contributing

Open a pull request that adds a folder under the relevant object-type directory. Keep
content generic and free of secrets, personal data, and internal-only references.
