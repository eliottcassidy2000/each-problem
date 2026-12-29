# Transfer 1256 — exact edge-orbit Burnside correction, first failure of factorial conjecture

Source [Opus S241](https://github.com/eliottcassidy2000/math/commit/4d24c6de9ef581dca8d91055cc7471c294027720). The proposed edge orbit formula T_n/2+(n−2)! holds through 6 but fails first at 7. Its residual was incorrectly called "self-loop orbits"; it also includes parallel edge-orbit excess.

Let T_n count orbits of physical directed transitions (T,e) under relabeling, where e is a named unordered pair of vertices and T^e is its single reversal. Let Q_n count orbits of undirected physical cube edges. The transition reversal involution sends (T,e) to (T^e,e); an undirected edge orbit is an orbit of this involution on transition orbits. Let R_{n−1} count rooted tournament classes at order n−1. Then

**Q_n=(T_n+R_{n−1})/2.**

Proof: an oriented transition orbit is fixed by reversal exactly when some permutation σ preserves the marked unordered pair e and sends T to T^e. The permutation exchanges the two endpoints of the cube edge; σ² belongs to Aut(T), which has odd order because a nontrivial involution on tournament vertices cannot preserve the arc between a swapped pair. Hence the 2-primary part of σ has order two, and raising σ to its odd order part gives a vertex involution sending T to T^e. Every transposed vertex pair forces an arc flip, so that involution must transpose just the endpoints of e. It sends T to T^e iff those endpoints have identical orientation to every other vertex, i.e. form a twin 2-module. Conversely that transposition always works for a twin pair. Contract the twin pair to a rooted vertex. This is a bijection of fixed transition orbits with rooted classes on n−1 vertices; expansion replaces the root by a two-vertex ordered transitive tournament, with the endpoint swap accounting for the two orientations. Burnside's involution formula proves the claim.

**Explicit finite formula at all n.** For an odd-part partition λ of n−2, let z_λ=∏_d d^{m_d}m_d!, and P(l)=∑_i(l_i−1)/2+∑_{i<j}gcd(l_i,l_j) for a list of odd cycle lengths. Then

T_n=∑_{λ odd parts}2^{P(λ,1,1)−1}/z_λ,
R_{n−1}=∑_{λ odd parts}2^{P(λ,1)}/z_λ.

For the first formula relabel the actual tail/head of the marked arc to 0,1, then quotient the boards with 0→1 fixed by S_{n−2} on the other labels. For the second, fix the rooted label and let S_{n−2} permute the others. Only odd-order permutations can fix a tournament. On each unordered-pair orbit of an odd permutation the orientation determines all others consistently. Within a length-d cycle there are (d−1)/2 such pair orbits, and between two cycles lengths d,e there are gcd(d,e). One orbit is fixed in advance in the first formula. Divide by z_λ in Burnside. Exact formulas (n,T,R,Q):
3, 4, 2, 3
4, 16, 4, 10
5, 88, 12, 50
6, 704, 48, 376
7, 8912, 296, 4604
8, 188288, 3040, 95664
9, 6847200, 54256, 3450728
10, 437069312, 1716608, 219392960
11, 49674860096, 97213472, 24886036784
12, 10169189235712, 9937755904, 5089563495808
13, 3786065734484352, 1849103423168, 1893957418953760
14, 2584485140200024064, 631027551238656, 1292558083875631360
15, 3257188815249086506240, 397616229914793600, 1628793215739500649920

In particular n=7 gives R/2=148 rather than 5!=120, hence Q=4604 rather than 4576. At n=8 R/2=1520 rather than720. The rooted count is at least 2^binom(n−1,2)/(n−2)!, so the factorial correction fails at large n by an exponential factor even without an asymptotic orbit estimate.

**Separate simple edges and loops.** Let L_n be the actual number of undirected physical edge orbits whose endpoints are isomorphic, and let P_n be the sum of multiplicity minus one over unordered *distinct* adjacent class pairs. Then E_n=Q_n−L_n−P_n. All R_{n−1} fixed transitions contribute twin loops, but other loops exist as well. A witness permutation σ mapping T to T^e with no requirement of preserving e must have precisely one even vertex cycle, and the flipped edge joins antipodal positions of that cycle: on an unordered-pair orbit, orientation transport has inconsistent sign exactly when a power of σ around the orbit swaps its two endpoints. Each even vertex cycle contributes precisely one such orbit (its antipodal pairs); no other pair orbit does. A single mismatch repairs exactly one inconsistent orbit. Conversely any permutation with exactly one even cycle allows boards satisfying all its signed orbit constraints except any prescribed antipodal pair in that cycle by choosing one free bit per orbit. This characterizes the possible permutation witnesses, not a count of their potentially repeated loop orbits.

Independent exact orbit census n≤7 (n,T,R,Q,L,E,P,number of class pairs with parallel orbits,max multiplicity):
3, 4, 2, 3, 2, 1, 0, 0, 1
4, 16, 4, 10, 5, 5, 0, 0, 1
5, 88, 12, 50, 14, 30, 6, 5, 3
6, 704, 48, 376, 53, 290, 33, 29, 4
7, 8912, 296, 4604, 310, 4086, 208, 198, 4
At n5 the residual Q−E=20 comprises 14 actual loops +6 parallel excess, not 20 loops. At n7 the correct residual is 518=310+208 (and not490). Thus the archive's "last unknown" mixes two distinct invariants and its underlying Q is wrong beginning at 7.

Replay JS (adjacent relabel transpositions generate ordinary isomorphism orbits, and fixing the tail/head labels generates transition orbits):
```js
function audit(n){const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);const N=pairs.length,L=1<<N,ix=Array.from({length:n},()=>Array(n));pairs.forEach(([i,j],k)=>ix[i][j]=ix[j][i]=k);
const trans=[];for(let r=0;r<n-1;r++){let p=Array.from({length:n},(_,i)=>i);[p[r],p[r+1]]=[p[r+1],p[r]];trans.push(pairs.map(([i,j])=>[ix[p[i]][p[j]],p[i]>p[j]]))}
function relabel(x,t){let y=0;for(let k=0;k<N;k++)if(((x>>t[k][0])&1)^t[k][1])y|=1<<k;return y}
function orbits(start,step,ts){let ids=new Int32Array(L).fill(-1),reps=[];for(let x=start;x<L;x+=step)if(ids[x]<0){let id=reps.length;reps.push(x);ids[x]=id;let Q=[x];for(let i=0;i<Q.length;i++)for(let t of ts){let y=relabel(Q[i],t);if(ids[y]<0){ids[y]=id;Q.push(y)}}}return {ids,reps}}
let A=orbits(0,1,trans),B=orbits(1,2,trans.slice(2)),F=0,Eor=0,loops=0,nonloop=new Map();
for(let i=0;i<B.reps.length;i++){let x=B.reps[i],y=B.ids[relabel(x^1,trans[0])];if(y<0)throw Error("invol");if(i===y)F++;if(i>y)continue;Eor++;let a=A.ids[x],b=A.ids[x^1];if(a===b)loops++;else{let key=Math.min(a,b)*A.reps.length+Math.max(a,b);nonloop.set(key,(nonloop.get(key)||0)+1)}}
return {n,T:B.reps.length,F,Eor,loops,E:nonloop.size,parallel:Eor-loops-nonloop.size,parallelPairs:[...nonloop.values()].filter(x=>x>1).length,maxMultiplicity:Math.max(...nonloop.values())}
}
for(let n=3;n<=7;n++)console.log(audit(n));
function oddParts(n,min=1){if(n===0)return [[]];let out=[];for(let p=min;p<=n;p+=2)for(let s of oddParts(n-p,p))out.push([p,...s]);return out}
function fac(n){let r=1n;for(let i=2n;i<=BigInt(n);i++)r*=i;return r}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pcount(l){let r=0;for(let i=0;i<l.length;i++){r+=(l[i]-1)/2;for(let j=0;j<i;j++)r+=gcd(l[i],l[j])}return r}
function rooted(n){let m=n-2,zf=fac(m),tn=0n,fn=0n;for(let l of oddParts(m)){let counts={};for(let k of l)counts[k]=(counts[k]||0)+1;let z=1n;for(let [k,c] of Object.entries(counts))z*=BigInt(k)**BigInt(c)*fac(c);let wt=zf/z;tn+=wt*(1n<<BigInt(pcount([...l,1,1])-1));fn+=wt*(1n<<BigInt(pcount([...l,1])))}if(tn%zf||fn%zf)throw Error("nonintegral");return [tn/zf,fn/zf]}
for(let n=3;n<=15;n++)console.log(n,rooted(n));
```

Archive lenses: [cyclotomic dictionary and forbidden-three](https://github.com/eliottcassidy2000/math/commit/5cecfeb2611de6737f07636692c499d8d4dc7602) suggests separating even and odd cycle roots; [Bott/sedenion pivot](https://github.com/eliottcassidy2000/math/commit/35abc80955cfd7ae41f5b200c352114bdc92afe7) keeps the order-two defect; [four modularity levels](https://github.com/eliottcassidy2000/math/commit/7de46d8a7882492336f3c3fefa2ca1685defff8b) distinguishes marked CRT channels from a simple quotient. [Euclid signed Walsh transport](https://github.com/eliottcassidy2000/each-problem/commit/5bd971de8a7e826fb257e0f5ecb42950d5327fd1) uses the same relabeling characters but at a different observer.

Scope: exact all-order physical edge-orbit Burnside formula and loop-witness classification, exact finite simple-edge/parallel census; no all-order closed form for L or P, no Chan–Pak proof.
