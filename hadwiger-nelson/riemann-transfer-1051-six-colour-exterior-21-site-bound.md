# Transfer 1051 — failed six-colour exteriors require at least 21 points

2027-01-01; chronological archive record opus:2026-10-16:S38, commit [6b7eecb](https://github.com/eliottcassidy2000/math/commit/6b7eecb78afab6e2056e6cf424616234a97e8a58). Source actual [S38 note](https://github.com/eliottcassidy2000/math/blob/6b7eecb78afab6e2056e6cf424616234a97e8a58/05-knowledge/results/six_colour_odd_carrier_twenty_vertices_20261016.md) and [THM-4661](https://github.com/eliottcassidy2000/math/blob/6b7eecb78afab6e2056e6cf424616234a97e8a58/01-canon/theorems/THM-4661-odd-degree-carriers-a-failed-six-colour-exterior-has-at-least-twenty-vertices-and-equality-testers-are-seven-colour-certificates.md) read. The source establishes 20 as a necessary exterior size, with odd-degree carrier hypotheses and classical list-critical input; it corrects the rotated pentagonal direction probe and credits the cubic circuit. This transfer refines the exterior bound using the published exact small unit-distance census, not the numerical field-probe rank.

## Theorem
Use THM-4661's hypotheses: F conjugation-stable in C without sqrt(-3), M/F finite odd degree, old proper six-colouring in F and finite exterior in M outside F. Then every exterior of at most 20 points preserves that colouring. If a vertex-minimal failed exterior has exactly 21 vertices, its degree multiset must be fourteen 5s and seven 6s, with 56 edges. Among degree-six vertices there are at most two edges. The degree-five induced graph is a Gallai forest with at most three components. If the degree-six subset has two internal edges, the degree-five graph must be connected, consisting of three 5-cycle blocks and a single bridge block.

This relies on the exact finite census of Boris Alexeev, Dustin Mixon and Hans Parshall, [The Erdős unit distance problem for small point sets, Theorem 1 and Tables 1–2](https://arxiv.org/html/2412.11914v2). Their theorem and graph6 table were actually read; their expensive enumeration was not independently rerun here. The following deduction and graph6 certificate are independent.

## Proof

1. Every exterior point touches at most one old point, so lists have sizes five or six. By vertex-minimality every degree is at least its list size, hence at least five. The exterior is triangle-free and distinct vertices have at most two common neighbours. All low vertices (degree equals list size) form a Gallai forest with only edge or odd-cycle blocks of length at least five, by THM-4661's use of the Borodin/Erdős–Rubin–Taylor degree-choosability theorem. Vertices of degree five are low, and their induced graph is again such a forest: deleting vertices from an edge/odd-cycle block forest creates only pieces of the surviving blocks and cannot create a new cycle. For order n<=19 the source already excludes failure.

2. For n=20 or n=21, the two-step-neighbour bound from THM-4661 gives n>=1+d+2d=1+3d for every degree d, so degree at most six. Let H denote the degree-six set, h=|H|, and L the degree-five set, l=n-h. Write e_H,e_L for induced edge counts. The exact degree identity is
   5l-2e_L=6h-2e_H.
   If l>0 and c is the component count of L, its Gallai forest satisfies e_L<=5(l-c)/4<=5(l-1)/4. Thus
   5(n-h)+5<=12h-4e_H,
   equivalently 5(n+1)+4e_H<=17h.
   Also 5n+h is even; if l=0 the edge total already exceeds the published maxima.

3. At n=20, h>=ceil(105/17)=7 and even, hence h>=8. Therefore at least (100+8)/2=54 edges. The primary census gives u(20)=54, with just one maximizer. Its graph6 code is the one recorded in Appendix Table 2 and decoded below. It has three degree-four vertices, two degree-seven vertices, and 22 triangles. No failed exterior can be this graph, contradiction.

4. At n=21, h>=ceil(110/17)=7 and odd. Hence e>=56. The census gives u(21)=57, with five maximizers; each has a triangle and maximum degree at least seven (see exact graph6 replay). Thus e=56, h=7 and l=14. The degree identity gives e_L=14+e_H, while 5(l-1)/4=65/4, hence e_H<=2. In the Gallai forest each odd-cycle block adds at least four vertices, so if g is its number of cycles then g=e_L-l+c=e_H+c and 4g<=l-c=14-c. Thus 4e_H+5c<=14. In particular c<=2 when e_H=0 or 1, and c=1 when e_H=2. (The weaker statement c<=3 also follows.) When e_H=2, g=3, with 13 noninitial vertices available. Three odd cycles of length at least 5 require at least 12 new vertices, and the next possible cycle length would require 14. All three are therefore 5-cycles, with exactly one extra vertex from a bridge. The case order 21 is not excluded; no universal six-colouring result.

## Exact census-record replay

Copy the six graph6 codes from the cited primary source Appendix Table 2, not from drawings. The following checks their adjacency, degrees and triangles; this does not independently reproduce the determination that the list is exhaustive.

```js
const codes=[
 "S?E@cQHWB?_Q?bDPAcYWKM_BC?OAiW@T[",
 "Tsc@IGC@GD?R?S?Wd@A_CK@HG@VM??PRKOUZ",
 "TCKx?D?OI?OMCBSA_L?ApA_gEA\\EG?PBSCPV",
 "TCTWACAG@@CDKC?e?QgQA@OMOq]F??OUcCEj",
 "TCS`?H??XIZ?K_Co`CG@JO[?EOSCpGOTSCE\\",
 "T??_`OhSCSYA@I?c?OyWBEa@c?SIU?Aa[?el"
];
function read(s){
 const n=s.charCodeAt(0)-63,b=[];
 for(const c of s.slice(1))for(let k=5;k>=0;k--)b.push(((c.charCodeAt(0)-63)>>k)&1);
 const A=Array.from({length:n},()=>Array(n).fill(0));let k=0;
 for(let j=1;j<n;j++)for(let i=0;i<j;i++)A[i][j]=A[j][i]=b[k++];
 const d=A.map(r=>r.reduce((a,b)=>a+b,0));let t=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let l=j+1;l<n;l++)
   if(A[i][j]&&A[i][l]&&A[j][l])t++;
 return [n,d.reduce((a,b)=>a+b,0)/2,Math.min(...d),Math.max(...d),t];
}
const rows=codes.map(read);
const want=[[20,54,4,7,22],[21,57,5,8,25],[21,57,3,7,23],
 [21,57,3,7,23],[21,57,3,7,23],[21,57,3,7,23]];
if(JSON.stringify(rows)!==JSON.stringify(want))throw Error("record");
```

## Structural transfer and next test

The archive's use of low/high list-critical vertices is a marked graph constraint, whereas u(n) is an unmarked density ceiling. At their equality boundary the *entire exact extremal deck* rules out a candidate even when its scalar edge count would pass. This matches the abstract-structures atlas's partial-observer/repair principle, the translations repository's marked triangle-degree bridge, and numerology's warning that 20 is not a theorem merely from matching another 20. The current peer [Kneser exterior-cube carrier](https://github.com/eliottcassidy2000/each-problem/commit/12cc954db9d453d2f9523f0a72153621f9a5ec49) likewise keeps a named cell representation rather than inferring structure from dimension; the two graph problems are not identified.

Three archive lenses: [score vs inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4). The residual task is to test the 56-edge 21-vertex stratum, in particular the tightly described 3-pentagon-plus-bridge core. A successful exclusion would be another necessary lower bound, not an equality tester construction.
