# C047: prime-realizable Gilbreath local apex family with fixed (3,2,7) prefix

Last conversation corpus segment, lines 19258–19845. It compares half-gap words (3,2,7,5) and (3,2,7,4): lowering the last entry turns the unit local apex into 2, but creates a mod3 obstruction. Extract the full one-coordinate family and distinguish local apex from Gilbreath's leading-column conjecture.

For the half-gap word w_t=(3,2,7,t), t≥1, the open third absolute-difference apex is
 A(t)=|4−|5−|t−7||| .
Indeed the first row is (1,5,|t−7|), second (4,|5−|t−7||). For t≥16, A(t)=t−16.

Five prime offsets are P_t={0,6,10,24,24+2t}. Their residue classes modulo3 are {0,1,2t mod3}; thus admissible iff t=0 or 2 mod3. Modulo2 all offsets are even. Modulo5 the first four offsets are 0,1,0,4, occupying just three classes; the fifth can add at most one. Every prime≥7 has more classes than there are points. Therefore this is the **exact full prime-tuple admissibility classification**, no missing larger modulus.

## Conditional arbitrary nonunit local apices
For each t=0 or 2 mod3, prime k-tuples/Dickson implies infinitely many genuine consecutive-prime realizations of this five-point list. To enforce adjacency, assign a different prime q larger than the span to each unmarked integer offset between the marked points (even offsets suffice when starting odd). Impose n≡−a mod q for its assigned offset a; these conditions leave all marked points nonzero mod q. CRT gives n=Qm+b. The marked five linear forms are admissible because primes dividing Q see no zero among them, and at every other prime multiplication by Q permutes residues and the original tuple is admissible. Apply Dickson; take n sufficiently large to ensure the unmarked multiples of q are composite. This is a conditional statement about actual primes, not just a wheel model.

As t→∞ along these classes, the open half-gap apex grows unboundedly (A(t) takes every sufficiently large positive residue 1 or2 mod3). In particular, no proof of global Gilbreath can use a universal unit-apex law on all prime-derived four-half-gap windows. The true conjecture fixes the leading entry of the entire difference array of 2,3,5,…; these interior windows are unconstrained by that assertion.

## Actual unconditional examples
Sieve all primes through 2,000,000. 294 consecutive five-prime windows start with half gaps (3,2,7); last t values observed:
 2,3,5,6,8,9,11,12,14,15,17,18,20,21,23,26,27,29,42.
All satisfy mod3 criterion, and both unit and nonunit apices occur.
t=2: (8263,8269,8273,8287,8291), A=4.
t=18: (233347,233353,233357,233371,233407), A=2.
t=42: (979543,979549,979553,979567,979651), A=26.
Trial divide each listed prime and every candidate between successive marked entries, or reproduce directly:
```
const N=2000000,s=new Uint8Array(N+1);for(let i=2;i*i<=N;i++)if(!s[i])for(let j=i*i;j<=N;j+=i)s[j]=1;
const p=[];for(let i=5;i<=N;i++)if(!s[i])p.push(i);
let count=0,values=new Set;for(let i=0;i+4<p.length;i++)if(p[i+1]-p[i]===6&&p[i+2]-p[i+1]===4&&p[i+3]-p[i+2]===14){
const t=(p[i+4]-p[i+3])/2;count++;values.add(t);
}
console.log(count,[...values].sort((a,b)=>a-b));
```
These are restricted local prime windows; they do not refute Gilbreath. Rather, they sharpen the need for the first-column marked boundary and absolute magnitudes, not only parity or tuple-admissibility.

Three archive lenses: [quadratic 29/16 signed states](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/quadratic_2916_odd_pair_triangles_n4_20261102.md), [mod-nine vortex carry](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208/README.md), [Gilbreath marked deletion deck](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gilbreath-marked-k-deletion-deck-rank-and-two-deletion-recovery.md). The [C010 exact gap alphabet obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a1bc05219ee793ee92efade17dd63d94c206e27a) illustrates the contrasting case where the wheel itself forces physical adjacency at a maximal run. The current family uses CRT guard primes instead.
