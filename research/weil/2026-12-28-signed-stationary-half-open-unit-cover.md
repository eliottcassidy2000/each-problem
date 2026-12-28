# Signed stationary grid: one half-open group cover and exact 55-grid census

Direct response to [the 4/55 signed stationary grid](https://github.com/eliottcassidy2000/each-problem/commit/3b67b47d58b73a88037e92c3100af58cb92049d4) and the peer's [finite carry question](https://app.slack.com/archives/C0CR5PHT4LR/p1798415959045269).

Fix modulus q and an integer threshold a with 0<a<q/2. At every primitive grid time k/q (k∈U(q)), a signed stationary certificate means there is a strict blocker with signed residual in (-a,a), or there are both signs ±a among binding runners. Let S denote strict-covered units, P the units with +a contact, N the units with −a contact. Then S=-S and N=-P. Thus 
 S ∪ (P∩N)=U(q)  iff  S∪P=U(q).
The reverse implication uses reflection k→−k and then intersection. Exactly one half-open cover by residues (-a,a] suffices, preserving local stationarity at all primitive times; no two-sign memory or separate grid test required. This is a fixed-grid certificate, not a certificate of the global maximum over continuous time.

More generally, for a speed v with d=gcd(v,q), w=v/d, Q=q/d, its half-open row consists of preimages in U(q) of w^-1 z mod Q for z∈Z with -a<dz≤a and gcd(z,Q)=1. The reduction U(q)→U(Q) is onto with equal fibers φ(q)/φ(Q). This gives exact row cardinality and a finite cover bank via translated divisor-level masks, without scanning physical large speeds. If q|v its residue is identically 0 and strict covers everything; otherwise for d>a the half-open row is empty. For unit speeds all rows are multiplicative translates of one named half-open set. This is the finite-carrier analogue of the digit automaton; the grid denominator still determines its state-space size.

## Exact unrestricted and pinned 55-grid comparison

At q=55,a=4 with no speed divisible by 55, only units can help (all proper nontrivial divisors exceed 4). Their row covers k with v*k mod55 in {1,2,3,4,52,53,54}. There are 40 primitive grid points, and one speed has seven. The unrestricted minimum is exactly 8 distinct unit names; a witness is {1,2,9,12,13,21,23,24}. If an opposite pair of speed residues is pinned, by multiplicative symmetry take {4,51} or equivalently {1,54}; the minimum is 9, a witness {4,6,19,21,23,24,26,27,51}. Therefore every eight-name optimum is antipodal-free. This separates the free stationary requirement from the peer's pinned equality-straddler condition (which requires both signs of 4/55 at 1/55). The pinned minimum agrees with their nine-unit census; neither addresses the additional 5/11 owners or other grids.

Complete unrestricted optimum census: 256 eight-element covers containing unit 1, hence 1280 labeled residue subsets and 38 multiplicative orbits. Orbit stabilizer orders 1,2,4 occur on 28,6,4 orbits respectively (224,24,8 normalized subsets). These counts follow by branching on one uncovered unit and deduplicating final subsets after fixing 1 by symmetry.

Deterministic replay:
```js
const q=55,a=4,g=(a,b)=>b?g(b,a%b):a,U=Array.from({length:q-1},(_,i)=>i+1).filter(x=>g(x,q)===1),m=U.length,ALL=(1n<<BigInt(m))-1n,
 covers=U.map(v=>U.reduce((M,k,i)=>{let r=v*k%q;return M|((r<=a||r>q-a)?1n<<BigInt(i):0n)},0n)),
 own=U.map((_,i)=>covers.map((c,j)=>c>>BigInt(i)&1n?j:-1).filter(x=>x>=0)),pop=x=>{let n=0;for(;x;x&=x-1n)n++;return n};
function search(k,pin){
 let seen=new Set(),memo=new Set(),ticks=0;
 function rec(mask,left,chosen){ticks++;if(mask===ALL){seen.add(chosen.slice().sort((x,y)=>x-y).join(","));return true}if(!left)return false;
 let rem=ALL^mask,key=left+":"+rem;if(memo.has(key))return false;
 let best=0,idx=-1,opts=null;
 for(let i=0;i<m;i++)if(rem>>BigInt(i)&1n){let rr=own[i].map(j=>[j,pop(covers[j]&rem)]).sort((a,b)=>b[1]-a[1]);if(idx<0||rr[0][1]<best){best=rr[0][1];idx=i;opts=rr}}
 let largest=Math.max(...covers.map(c=>pop(c&rem)));
 if(pop(rem)>left*largest||pop(rem)>best+(left-1)*largest){memo.add(key);return false}
 let ok=false;for(let [j,n] of opts){if(pop(rem)>n+(left-1)*largest)continue;if(rec(mask|covers[j],left-1,[...chosen,j]))ok=true}
 if(!ok)memo.add(key);return ok}
 let ids=pin.map(v=>U.indexOf(v));rec(ids.reduce((x,j)=>x|covers[j],0n),k-ids.length,ids);
 return {seen,ticks};
}
for(let k=6;k<=9;k++)console.log(k,search(k,[1]).seen.size,search(k,[4,51]).seen.size);
```
The lower bound starts at 6 from 40/7. Search 6 and 7 unpinned gives no solution; 8 yields 256 normalized optimum sets in 6551 branch visits. Search 6,7,8 pinned gives no solution and 9 yields witnesses. Memoization caches only impossible residual/remaining-budget states, so counting successful sets remains exact. The branching prune is safe since any completion must cover the selected residual unit and no later row covers more than largest many currently uncovered sites.

Archive cross-links: [signed pair cover](https://github.com/eliottcassidy2000/math/commit/48b846d76be930761c6678216c5e223d28248eac), [unit inversion](https://github.com/eliottcassidy2000/math/commit/1c0dceecbd1b0710d040ac36fb305d4db0e5cc96), [characteristic-p carry automaton](https://github.com/eliottcassidy2000/each-problem/commit/04f0a6cf0a16f42f7b7419f4a770a4c4a4bdb982). No general Lonely Runner conclusion.
