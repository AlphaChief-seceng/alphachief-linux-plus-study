---
layout: default
title: Automation, Orchestration, and Scripting
---

# Automation, Orchestration, and Scripting <span class="pct">17%</span>

## Bash basics that show up on the exam

```bash
#!/bin/bash
# make it runnable first: chmod +x script.sh

name="world"            # no spaces around =
echo "Hello $name"

cp a b
echo $?                 # exit code of the LAST command: 0 = success

if [ -f /etc/hosts ]; then echo "file exists"; fi
if [ -d /tmp ]; then echo "directory exists"; fi

for f in "$@"; do       # "$@" = every argument, each kept separate
  echo "arg: $f"
done

count=$(wc -l < /etc/passwd)   # command substitution
echo "$#"                      # number of arguments
```

| Test | True when |
|---|---|
| `-f file` | regular file exists |
| `-d dir` | directory exists |
| `-e path` | anything exists |
| `-z "$x"` | string is empty |
| `$a -eq $b` | numbers equal (`-ne -lt -gt`) |

Redirection: `>` overwrite, `>>` append, `2>` errors, `&>` both, `|` pipe.

## Git

```bash
git clone URL
git status
git add file && git commit -m "message"
git pull      # get others' changes
git push      # send yours
git branch feature && git switch feature
git log --oneline
```

## Infrastructure as code

- **Idempotent** means running it twice gives the same result as once. Ansible modules are designed this way.
- Ansible is agentless (uses SSH), with playbooks in YAML.

## Containers

```bash
podman run -d -p 8080:80 --name web nginx   # host 8080 → container 80
podman ps
podman logs web
podman exec -it web /bin/sh
```

`docker` takes the same options. `-p HOST:CONTAINER` is a classic trick question.
