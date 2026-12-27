# The ten-site balanced switch lifts again, on only one of its two shores

Starting with [Hadamard's ten-site witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798355309329889), adjoin two vertices on one named shore, preserving the full named principal skew-determinant deck and all named scores under the cut switch. On the four-site shore, **zero** of 10,240 named extensions keep the Hamilton tie (smallest absolute difference 6). On the six-site shore, **ten** of 49,152 keep the tie, paired by interchange of the two new vertices. All five pairs split the odd-cycle packing polynomial. Thus this construction does extend to twelve vertices, but not by alternating which shore receives the new pair.

Both boards are strong: the old witness contains a spanning directed cycle, and each new vertex has at least one in- and one out-contact on the opposite old shore. The expanded cut is precisely sign conjugacy on skew adjacency, so each named principal skew spectrum survives. Every old vertex on the opposite shore has one out-contact and one in-contact to the added pair, and every new vertex has half the old opposite shore each way. This also proves that the complementary-contact condition enumerates **all** possibilities for a two-vertex same-shore extension preserving named scores under this cut.

| Out-masks to old vertices (x,y) | x→y | H on both |
|---|---:|---:|
| (306,964) | 1 | 316615 |
| (308,704) | 1 | 290569 |
| (830,453) | 0 | 357033 |
| (103,156) | 0 | 450637 |
| (365,666) | 1 | 454169 |

The first witness has full masks
```
[3780,2465,1874,3895,2627,2709,1322,1372,49,1474,2354,964]
[3636,2385,1954,4039,1356,1434,2597,2643,193,1330,2498,820]
```
and packing polynomials (1+57855z+39704z²+5061z³+100z⁴) and (1+57791z+39698z²+5070z³+105z⁴). Their difference is z(2−z)(32+19z+5z²). Here and for the other four candidates, independent subset Hamilton DP agrees with the port count. No further extension or infinite family is claimed.

## Two-port count

Split a Hamilton path at its two new vertices x,y, into ordered old runs A,B,C. The two outer runs can be empty, and a blank outer endpoint is a dummy with an automatic admissible contact. For B nonempty, precompute the four-index tensor Q(i,j,k,l): the endpoints adjacent to the new vertices are last(A)=i, first(B)=j, last(B)=k, first(C)=l. For each ordered partition, add L_A(i) · M_B(j,k) · R_C(l), where M counts old Hamilton paths of its subset with named ends and L/R sum out the unused outer endpoint. Contract Q against the four literal new contacts. For B empty use a separate two-index tensor and multiply by the actual x→y arc. Sum both orders x,y and y,x. This counts all Hamilton paths because the split at the new vertices is unique.

## Reproducible exact enumeration

```js
const T=[708,417,850,823,579,661,298,348,49,450],S=783,U=1023;
function ports(a){
 const n=10,N=1024,p=11,D=new Float64Array(N*n*n);
 const L=Array.from({length:N},()=>new Float64Array(p));
 const R=Array.from({length:N},()=>new Float64Array(p));
 L[0][n]=R[0][n]=1;
 for(let i=0;i<n;i++)D[((1<<i)*n+i)*n+i]=1;
 for(let s=1;s<N;s++)for(let x=s;x;x&=x-1){
  let i=31-Math.clz32(x&-x);
  for(let y=s;y;y&=y-1){
   let j=31-Math.clz32(y&-y),v=D[(s*n+i)*n+j];if(!v)continue;
   L[s][j]+=v;R[s][i]+=v;
   for(let k=a[j]&~s;k;k&=k-1){let z=k&-k;D[((s|z)*n+i)*n+31-Math.clz32(z)]+=v;}
  }
 }
 const Q=new Float64Array(p**4),A=new Float64Array(p*p);
 for(let b=0;b<N;b++){
  let rem=U^b,ar=rem;
  while(true){
   const ls=L[ar],rs=R[rem^ar];
   for(let i=0;i<p;i++)if(ls[i])for(let j=0;j<p;j++)if(rs[j]){
    if(!b)A[i*p+j]+=ls[i]*rs[j];
    else for(let x=b;x;x&=x-1){let k=31-Math.clz32(x&-x);for(let y=b;y;y&=y-1){
     let l=31-Math.clz32(y&-y),v=D[(b*n+k)*n+l];
     if(v)Q[((i*p+k)*p+l)*p+j]+=v*ls[i]*rs[j];
    }}
   }
   if(!ar)break;
   ar=(ar-1)&rem;
  }
 }
 return {Q,A};
}
function count(P,x,y,xy){
 const p=11;let v=0;
 function sum(a,b,arc){
  let ins=[],out=[],m1=[],m2=[];
  for(let i=0;i<10;i++){((a>>i&1)?m1:ins).push(i);((b>>i&1)?out:m2).push(i);}
  ins.push(10);out.push(10);
  for(let i of ins){
   if(arc)for(let j of out)v+=P.A[i*p+j];
   for(let k of m1)for(let l of m2)for(let j of out)v+=P.Q[((i*p+k)*p+l)*p+j];
  }
 }
 sum(x,y,xy);sum(y,x,!xy);
 return v;
}
const P=ports(T),Q=ports(T.map((v,i)=>v^(S>>i&1?U^S:S)));
const pop=x=>x.toString(2).replace(/0/g,"").length;
for(const sh of [S,U^S]){
 const other=U^sh,all=Array.from({length:1024},(_,i)=>i);
 const C=all.filter(i=>!(i&sh)&&2*pop(i)===pop(other)),K=all.filter(i=>!(i&other));
 let tests=0,min=Infinity,hit=[];
 for(let c of C)for(let a of K)for(let b of K)for(let e of [0,1]){
  let x=c|a,y=(other^c)|b,h=count(P,x,y,e),j=count(Q,x^other,y^other,e);
  tests++;min=Math.min(min,Math.abs(h-j));if(h===j)hit.push([x,y,e,h]);
 }
 if(sh===S?(tests!==49152||hit.length!==10):(tests!==10240||hit.length||min!==6))throw Error("census");
 console.log({sh,tests,hit,min});
}
```

All counts in this replay are exact integers below 12!. For the packing polynomial, count directed cycles on each named odd subset by summing paths returning to its least vertex. Then use set-partition recursion: for the least present vertex, either omit it or select its one odd-cycle block and recurse on the complement. This counts all disjoint odd-cycle packings once.

## Archive parallels

- [Eroded diamonds that agree as actual sets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7845-L7853): a stronger named observer than aggregate mass. Here the named principal deck and H both survive while the packing polynomial still separates the witnesses.
- [Near/far variance equivalence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23101-L23106): two superficially different sums can encode a single obstruction. Here the two three-run orders must both be counted, but the ten successes reduce to five unordered contact pairs.
- [The focused witness-attainment bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50603-L50611): replace global work by the exact dependencies. Here the reusable port tensor keeps the four endpoints required for repeated Hamilton evaluations.
