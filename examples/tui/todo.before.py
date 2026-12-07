import sys
tasks=[("Write report",False),("Fix login bug",True),("Book flights to Gothenburg for the autumn planning offsite",False)]
def main():
    while True:
        print("TODO")
        for i,(t,d) in enumerate(tasks): print(i,t,d)
        try: c=input("cmd: ")
        except EOFError: return
        if c=="q": return
        if c.startswith("d "):
            i=int(c[2:]); tasks[i]=(tasks[i][0],True)
        elif c.startswith("a "): tasks.append((c[2:],False))
main()
