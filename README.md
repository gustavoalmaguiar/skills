# Skills

My own skills for Claude Code.

| Skill | What it does |
| --- | --- |
| [gustavo-ui](gustavo-ui/SKILL.md) | My taste for web apps and tools, the order to work in, how an approved mockup becomes a real app, and a script that measures the finished screen |

## Install

Copy the skill into Claude Code's skills folder, then install what its check script needs:

```sh
cp -R gustavo-ui ~/.claude/skills/
cd ~/.claude/skills/gustavo-ui/scripts && npm install
```

The check script also needs Google Chrome. `gustavo-ui` refers to several `emil-*` skills for depth on single topics. Those aren't in this repository.

The Inter font in `gustavo-ui/assets` comes with its own [license](gustavo-ui/assets/inter-LICENSE.txt).
