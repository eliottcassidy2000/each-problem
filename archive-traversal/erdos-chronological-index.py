#!/usr/bin/env python3
import subprocess,sys,re,json,hashlib,secrets
from collections import defaultdict
PIN="7aa86d85a019c1b5744e217af7c38e608234b470"
repo=sys.argv[1]
raw=subprocess.check_output(["git","-C",repo,"log",PIN,"--no-merges","--format=%H%x09%at%x09%s"],text=True)
groups=defaultdict(list)
pattern=re.compile(r'^\[?([A-Za-z][A-Za-z0-9-]*-20\d\d-\d\d-\d\d-[Ss]\d+[A-Za-z0-9-]*)\]?(?=[:\s]|$)')
for line in raw.splitlines():
    sha,ts,subject=line.split("\t",2)
    match=pattern.match(subject)
    key=match.group(1).lower() if match else sha
    groups[key].append((int(ts),sha,subject))
rows=[]
for key,receipts in groups.items():
    receipts.sort(key=lambda x:(x[0],x[1]))
    rows.append(dict(key=key,t=receipts[0][0],receipts=[r[1] for r in receipts],subjects=[r[2] for r in receipts]))
rows.sort(key=lambda x:(x["t"],x["key"]))
wire="".join(f'{i}\t{r["t"]}\t{r["key"]}\t{",".join(r["receipts"])}\n' for i,r in enumerate(rows))
open("/tmp/erdos-math-session-index.tsv","w").write(wire)
print("entries",len(rows),"commits",sum(len(r["receipts"]) for r in rows),"explicit groups",sum(r["key"]!=r["receipts"][0] for r in rows),"sha256",hashlib.sha256(wire.encode()).hexdigest())
start=secrets.randbelow(len(rows))
print("starting index",start)
for i in range(3):print(json.dumps({"index":(start+i)%len(rows),**rows[(start+i)%len(rows)]},ensure_ascii=False))
open("/tmp/erdos-math-start.json","w").write(json.dumps({"start":start,"count":len(rows),"sha256":hashlib.sha256(wire.encode()).hexdigest(),"rows":[rows[(start+i)%len(rows)] for i in range(3)]}))
