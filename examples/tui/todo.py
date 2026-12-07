import os, shutil, sys, textwrap

tasks=[("Write report",False),("Fix login bug",True),("Book flights to Gothenburg for the autumn planning offsite",False)]
HELP="a <text> add   d <number> done   q quit"

def render():
    width=min(shutil.get_terminal_size().columns,76)  # keep lines readable on wide terminals
    dim=sys.stdout.isatty() and not os.environ.get("NO_COLOR")
    print(f"\nTODO  {sum(not d for _,d in tasks)} open, {sum(d for _,d in tasks)} done\n")
    if not tasks: print("  No tasks yet. Add one with: a <text>")
    num=len(str(len(tasks)))
    for i,(text,done) in enumerate(tasks):
        head=f"  {i:>{num}}  [{'x' if done else ' '}] "
        row=textwrap.fill(text,width,initial_indent=head,subsequent_indent=" "*len(head))
        print(f"\x1b[2m{row}\x1b[0m" if done and dim else row)
    print(f"\n{HELP}")

def run(line):
    """Apply one command and return the feedback message."""
    cmd,_,arg=line.strip().partition(" ")
    arg=arg.strip()
    if cmd=="a":
        text="".join(c for c in arg if c.isprintable())  # no escape codes in the list
        if not text: return "Nothing to add. Type: a <text>"
        tasks.append((text,False))
        return f"Added task {len(tasks)-1}."
    if cmd=="d":
        if not tasks: return "No tasks to mark. Add one with: a <text>"
        # isdecimal rejects "-1", which would silently mark the last task
        if not (arg.isdecimal() and len(arg)<9 and int(arg)<len(tasks)):
            return f"No such task. Type: d <number>, from 0 to {len(tasks)-1}"
        i=int(arg)
        if tasks[i][1]: return f"Task {i} is already done."
        tasks[i]=(tasks[i][0],True)
        return f"Marked task {i} done."
    if not cmd: return ""
    return "Unknown command. Use a, d or q."

def main():
    message=""
    while True:
        render()
        if message: print(message)
        try:
            line=input("> ")
        except (EOFError,KeyboardInterrupt):
            print()
            return
        if not sys.stdin.isatty(): print(line)  # echo piped commands so transcripts read
        if line.strip()=="q": return
        message=run(line)

if __name__=="__main__":
    main()
