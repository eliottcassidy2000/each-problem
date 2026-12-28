# Transfer 1148 — infinitely many primes in the actual conditional Hamilton mean

Pinned archive index884/raw885, Opus March22 S154 [source](https://github.com/eliottcassidy2000/math/commit/e1f37e05f29fcb7ef3789e1cec79077dbc1d5852), tournament_primes_s154.py/out. The exact n5/n6 OCR values are useful; the proposed finite exceptional-prime hierarchy is not a theorem. [Earlier OCR replay](https://github.com/eliottcassidy2000/each-problem/commit/873b0a98791073b280a287a82f81c262b1974824) resolves n7–9. [Transfer 1147](https://github.com/eliottcassidy2000/each-problem/commit/c1ca5bdd3c7f5c229ddb295ca6b014c64d190f9f) proves infinitely many primes for the integral score *projection operator*. **We now prove that the actual scalar conditional Hamilton mean E[H|score] has infinitely many distinct primes in its reduced denominators.** This does not assert the same for the one aggregate OCR variance ratio.

## Two rational series, one nonrational quotient

Use the named score fibers from transfer 1147: s_i=i−1+2·1[i=1]−2·1[i=n]. Exactly two uphill (increasing-label) tournament arcs cross every proper prefix cut. Let C_n be the number of boards, F_n the sum of their Hamilton counts. For k=n−2≥1, denote c_k=C_(k+2), f_k=F_(k+2). From the two-stub Pell transfer,
```
c_0=0,c_1=1, c_(k+2)=4c_(k+1)−2c_k;
Σ c_k z^k=z/(1−4z+2z²).
```
The new bounded-cut **joint path and board** transfer proves
```
f_0=0,f_1=1,f_2=20,f_3=174,
f_k=11f_(k−1)−28f_(k−2)+22f_(k−3)−12f_(k−4), k≥4;
Σ f_k z^k=(z+9z²−18z³)/(1−11z+28z²−22z³+12z⁴).
```
Here f_k is the exact numerator stock of compatible (board,Hamilton path) pairs, not the mean. The first values for k=1…12 are 1,20,174,1376,10692,82672,638200,4924096,37985936,293018944,2260273888,17435083776, independently agreeing with the earlier score-multiplicity DP.

**Denominator theorem.** If all the reduced f_k/c_k had denominators from a finite prime set S, their coefficients would belong to the finitely generated ring Z[1/p:p∈S]. Apply the classical Hadamard quotient theorem (Pourchet–van der Poorten, characteristic zero, rational series with eventual nonzero divisor coefficients and quotient coefficients in a finitely generated ring; see [van der Poorten, Hadamard operations on rational functions, Theorem A](https://www.numdam.org/article/GAU_1982-1983__10_1_A3_0.pdf#page=2)). It would imply Σ_(k≥1)(f_k/c_k) z^k is rational. We show it is not, by distinct poles.

Write a=2+√2, b=2−√2, q=b/a∈(0,1), so c_k=(a^k−b^k)/(2√2). The characteristic polynomial of f is p(x)=x⁴−11x³+28x²−22x+12. It has four distinct roots: two positive real roots in (2.46,2.48) and (7.71,7.72), and a nonreal conjugate pair of modulus between 0.79 and 0.80. These bounds are rigorous: multiply the endpoint evaluations by 100⁴ to obtain respectively 19036656,−30429184,−103829619,178835456. The remaining two have sum between .80 and .83, product 12/(r₁r₂) between .62 and .64, giving negative discriminant and the tighter stated modulus bounds from the endpoint products. Their nonzero moduli follow from constant term12. Thus any ratio of two distinct root magnitudes above 1 either lies between 3 and 3.2 or between 9.6 and 9.8; the complex pair have equal magnitudes but distinct phases. None is a positive power of a/b=3+2√2 (between 5.8 and 5.9, square>33). In particular no distinct roots have ratio q^j for any integer j.

The recurrence gives f_k=Σ_i A_i r_i^k with constant complex A_i, at least one nonzero. In a disk about zero the quotient series equals
```
2√2 Σ_i A_i Σ_(j≥0) [ (r_i/a) q^j z / (1−(r_i/a) q^j z) ].
```
For compact sets avoiding the pole bank this sum converges locally uniformly (the high-j tail is geometric). It defines a meromorphic continuation with distinct poles at z=a/(r_i q^j) for each active i and all j≥0. Each has nonzero residue and cannot cancel with any other term by the root-ratio bounds. Thus infinitely many poles, contradicting rationality. The conditional means f_k/c_k are the uniform score-fiber means because relabeling makes named and sorted score conditioning identical for H. There must be infinitely many prime divisors of their reduced denominators. This is a theorem using an explicit finite transfer and the established Hadamard quotient theorem, rather than an extrapolation from denominator numerology.

## Proof of the bounded cut-state recurrence
Scan labels increasing. Board state: exactly two pending uphill arcs, each marked by its source and whether it is selected for the Hamilton path. Two stubs from one source with the same selection bit are indistinguishable. At each interior vertex choose terminating stubs, at most one per source (simple tournament), then start the same number of new ones. At the first vertex begin two, at last terminate both. Selected stubs terminated at this site supply its incoming path edge, and at most one may be selected.

For the path, represent all already processed fragments by their start and end tokens. A start token is either the global path start or an already scanned vertex awaiting an incoming downward arc from a future vertex. An end token is the global path end or the source of a selected pending uphill stub. No other path endpoint can remain. Store all down-target labels and the matching of fragment start/end tokens. At the new vertex:
- If it has no incoming selected terminating stub, choose a future downward predecessor (record this vertex as pending down target), or mark the unique global start if none used.
- For its outgoing edge, choose one new uphill stub (if available), or choose an old pending down target, or mark the unique global end if unused. Reject an old down target which is the source of an uphill stub terminating now, since that pair is oriented uphill in the board.
- Merge the fragments attached to the incoming/outgoing choices; if they are the same old fragment, reject the resulting directed cycle. Reject a completely closed start-to-end fragment before the final vertex. At final require exactly one completed fragment and no stubs or down targets.

These moves count all legal pairs uniquely: every board arc not represented by an uphill stub is descending, and every Hamilton path edge is either a chosen up stub or a matching down choice at its larger endpoint. A repeated identical board stub is deliberately counted only once when choosing a subset to terminate. Distinct source IDs must not be merged, nor can a selected and unselected stub of the same source be exchanged unnoticed. Only currently live labels are needed; canonically renumber by their creation order. The global end flags remain in the fragment pairs. There are at most two selected pending up stubs and at most three pending down targets (cut flow: #downs + global-start = #selected ups + global-end). Thus finitely many states independent of n.

The following full JavaScript BigInt replay enumerates 228 reachable states including transients, 226 states active at steady depth, and has closed transition support. Let T be the 228×228 internal transition matrix; initial row is first-vertex outputs, terminal column counts final completions. Hence f_k=uT^k v. The asserted order-four recurrence can be certified without assuming a guessed pattern: by Cayley–Hamilton the recurrence residual itself obeys the degree-228 characteristic recurrence. Verify 228 consecutive zero residuals; it is then zero forever. Code verifies more than needed. All arithmetic for counting and certification is integer.

```js
const START=-1,END=-2;
function canon(s){let ids=[...new Set([...s.up.map(x=>x[0]),...s.down])].sort((a,b)=>a-b),r=new Map(ids.map((x,i)=>[x,i])),f=x=>x<0?x:r.get(x);let up=s.up.map(([i,u])=>[f(i),u]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),down=s.down.map(f).sort((a,b)=>a-b),c=s.c.map(([a,b])=>[f(a),f(b)]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(c.some(x=>x.includes(undefined)))throw Error("unmarked endpoint");return JSON.stringify({up,down,c})}
const empty=JSON.stringify({up:[],down:[],c:[]});
function trans(key,mode){let {up,down,c}=JSON.parse(key),nid=1+Math.max(-1,...up.map(x=>x[0]),...down),out=new Map,seen=new Set;
for(let mask=0;mask<1<<up.length;mask++){let ends=up.filter((_,i)=>mask>>i&1),surv=up.filter((_,i)=>!(mask>>i&1));if(new Set(ends.map(e=>e[0])).size<ends.length)continue;let sig=JSON.stringify([ends,surv]);if(seen.has(sig))continue;seen.add(sig);
if(mode===2&&surv.length)continue;let born=mode===0?2:mode===2?0:ends.length;let used=ends.filter(x=>x[1]);if(used.length>1)continue;
let ins=used.length?[["u",used[0][0]]]:[...(mode!==2?[["d",nid]]:[]),...(!c.some(p=>p[0]===START)?[["s",START]]:[])];
let outs=[...(born?[["u",nid]]:[]),...(!c.some(p=>p[1]===END)?[["e",END]]:[]),...down.filter(d=>!ends.some(x=>x[0]===d)).map(d=>["d",d])];
for(let [itype,i] of ins)for(let [otype,o] of outs){let a=itype==="u"?c.findIndex(p=>p[1]===i):-1,b=otype==="d"?c.findIndex(p=>p[0]===o):-1;if(itype==="u"&&a<0||otype==="d"&&b<0)throw Error("missing comp");if(a>=0&&a===b)continue;
let start=a>=0?c[a][0]:i,end=b>=0?c[b][1]:o;
let nc=c.filter((_,j)=>j!==a&&j!==b).concat([[start,end]]),nd=down.filter(d=>otype!=="d"||d!==o);if(itype==="d")nd.push(nid);
let nu=surv.slice();for(let j=0;j<born;j++)nu.push([nid,otype==="u"&&j===0?1:0]);
if(mode===2){if(nu.length||nd.length||nc.length!==1||start!==START||end!==END)continue;out.set("end",(out.get("end")||0n)+1n)}
else{if(nc.some(p=>p[0]===START&&p[1]===END))continue;let z=canon({up:nu,down:nd,c:nc});out.set(z,(out.get(z)||0n)+1n)}
}}
return out}
function step(m,mode){let o=new Map;for(let [k,v] of m)for(let [z,w] of trans(k,mode))o.set(z,(o.get(z)||0n)+v*w);return o}

let map=trans(empty,0), vals=[], pool=new Set(map.keys());
for(let n=2;n<=240;n++){
  if(n>2){map=step(map,1);for(let k of map.keys())pool.add(k)}
  vals.push(step(map,2).get("end")||0n)
}
if(pool.size!==228)throw Error("state count");
for(let k of pool)for(let z of trans(k,1).keys())
  if(!pool.has(z))throw Error("not closed");
if(vals.slice(0,4).join(",")!=="0,1,20,174")throw Error("initial");
for(let k=4;k<vals.length;k++)
  if(vals[k]!==11n*vals[k-1]-28n*vals[k-2]+22n*vals[k-3]-12n*vals[k-4])
    throw Error("recurrence");
```

Independent switch of the replay to 500 orders agrees with the recurrence at every term. Exact quotient checks for all 93 odd prime k≤491 return a nontrivial odd divisor of the reduced denominator; the earlier disjoint-prime theorem for c_k makes these 93 disjoint surviving prime sets. This last finite result is not needed for the infinite theorem, and that theorem does not assert that every prime-indexed Pell divisor survives.

## Archive lenses and boundary
- [Exact score histogram DP](https://github.com/eliottcassidy2000/each-problem/commit/f18d198d3ec2d7bcff07b3528b35fc8997f8ca89) carries the first Hamilton port; this new transfer keeps the moving up/down cut and resolves an all-order narrow family.
- [Fibonacci/odd field clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguish separate return sequences; here the two series really are rational separately, while their ratio has infinitely many poles.
- [Finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) distinguish the formal finite expansion from a meromorphic limit. Here the pole bank is a literal analytic obstruction, not a metaphor of modularity.
- [Peer's one-fiber dyadic lift](https://github.com/eliottcassidy2000/each-problem/commit/6340e53a2f16f9c54b301d5c00bae820ae08996e) is complementary: residue selection in actual H versus new prime divisors in a conditional mean.

No theorem about all primes occurring, infinitely many in the single OCR ratio, classical modular forms, or absolute Hamilton spectrum coverage.
