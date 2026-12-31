# Exact four-gap perturbation guard optimum in the eight-million witness cone

Using [Cauchy's literal 201-gap cone](https://github.com/eliottcassidy2000/each-problem/commit/93792d89791ff242e297b6840c2902d274fb3b4e) at indices 5187788..5187988 (true endpoints 89462179..89466277), enumerate every variant supported within **any four consecutive gaps** in the cone, preserving each original parity and dyadic bucket and restoring that window's endpoints exactly. Deduplicate smaller supports. With the old fifteen additional guards (18 including 3,5,7), precisely 1,612 nontrivial variants exist, 53 survive guards, and two are nonbinary anywhere in ROW174 of the cone. Both have apex 2 at depth200 and maximum 17 on row174. They share first two changed gaps and differ in the last two:

- (65,12,63,31) -> (101,16,33,21), as Cauchy found, third displaced position 89465839=151*592489.
- (65,12,63,31) -> (101,16,35,19), third displaced position 89465843=43*691*3011.

The first two changed endpoints are common, 89465741=37*167*14479 and 89465773=2131*41983. Thus the EXACT minimum added guard count for this entire local support-four bank at row174 (also at its row200 apex) is one; the five successful one-prime choices are **37,167,2131,14479,41983**. The sharp minimum is 37. Guard151 only kills Cauchy's first witness, not the second. No claim about other support sizes, other cones, or the whole 8M guard bank.

Reproducible JavaScript:
```js
const X=[2,13,14,15,13,8,7,8,16,3,3,12,15,27,5,4,11,3,10,11,6,16,12,5,7,15,24,11,16,12,2,3,7,11,4,8,1,2,12,12,1,2,10,2,1,2,21,21,13,6,2,3,21,30,6,9,4,9,23,4,14,19,12,11,9,10,3,5,6,1,8,15,16,2,19,11,7,8,7,8,3,7,3,5,4,6,14,21,31,8,1,5,1,6,3,2,9,3,21,6,10,5,6,10,2,1,24,8,3,42,15,9,19,6,11,10,3,17,19,20,1,12,2,13,6,5,6,1,2,25,3,8,12,7,2,10,9,27,3,6,39,5,21,3,7,20,25,5,1,8,4,32,3,10,8,4,14,1,6,2,12,6,28,20,10,9,6,5,10,2,3,7,2,3,7,6,65,12,63,31,5,10,6,5,3,22,3,11,9,16,33,3,9,6,14,3,3,15,4,11,7],G=[3,5,7,11,13,17,23,29,31,47,53,83,97,131,157,401,463,827];
const P=[89462179];for(let x of X)P.push(P.at(-1)+2*x);
function factor(x){let a=[];for(let p=2;p*p<=x;p+=(p===2?1:2))if(x%p===0){a.push(p);while(x%p===0)x/=p}if(x>1)a.push(x);return a}
const opts=X.map(x=>{let t=2**Math.ceil(Math.log2(x));return Array.from({length:t-(t>>1)},(_,j)=>(t>>1)+1+j).filter(y=>(y-x)%2===0)});
const seen=new Set(),bad174=[],bad200=[];let raw=0,survive=0;
function go(i,A=[],sum=0){
 if(A.length===4){
  if(sum!==X.slice(i,i+4).reduce((a,b)=>a+b,0))return;
  let edits=A.map((v,j)=>v!==X[i+j]?[i+j,v]:null).filter(Boolean);
  if(!edits.length)return;let key=JSON.stringify(edits);if(seen.has(key))return;seen.add(key);raw++;
  let p=P[i],ps=[];for(let j=0;j<4;j++){p+=2*A[j];if(G.some(g=>p%g===0))return;if(p!==P[i+j+1])ps.push(p)}
  survive++;let a=X.slice();for(const [j,v] of edits)a[j]=v;let row174;
  for(let k=1;k<=200;k++){a=a.slice(1).map((v,j)=>Math.abs(a[j]-v));if(k===174)row174=Math.max(...a)}
  let rec={edits:edits.map(([j,v])=>[j+5187788,X[j],v]),p:ps,factors:ps.map(factor),r174:row174,r200:a[0]};
  if(row174>1)bad174.push(rec);if(a[0]>1)bad200.push(rec);return;
 }
 for(const x of opts[i+A.length])go(i,[...A,x],sum+x)
}
for(let i=0;i+4<=X.length;i++)go(i);
if(raw!==1612||survive!==53||bad174.length!==2||bad200.length!==2)throw Error("census");
console.log({raw,survive,bad174,bad200});
```
