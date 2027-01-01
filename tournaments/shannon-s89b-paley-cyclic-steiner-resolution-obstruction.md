# S89b transfer: Paley Fano decomposition does not generalize to cyclic Steiner resolution

2027-01-01. Read actual [S89b handoff](https://github.com/eliottcassidy2000/math/commit/6275e8e20d1e671a7e21afebe74c881b0e145f59), [THM-209 including maintained correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-209-independence-polynomial.md), and the full independence_poly_n7_89b.py script. OCF is already known/proved; retain literal cycles modulo rotation, not collapsed supports.

## Cyclically invariant Steiner triple systems inside Paley tournaments

For prime p≡3 mod4, orient x→y iff y−x lies in H=QR(F_p^*). A cyclic Steiner triple system (STS) here means a translation-invariant family of directed-triangle supports containing every unordered vertex pair exactly once. We do not assume or claim that all Steiner decompositions must be cyclic. Paley's full triangle design has pair parameter λ=(p+1)/4, so a complete resolution would require λ STS layers.

A directed triangle has cyclic step word a,b,c∈H, a+b+c=0. Translation orbits are exactly these step words modulo cyclic rotations when p>3; because p prime, stabilizer of a three-set is trivial. A distinct unordered triple {a,b,c} of steps gives two **different** cyclic word orbits. An orbit contributes once to the coverage of every pair of each difference class ±a,±b,±c. Since H contains exactly one sign representative of every difference class, a cyclic STS is precisely a perfect matching in the zero-sum 3-uniform hypergraph on H, with each selected edge given one of its two possible cyclic orderings.

If λ full triangle layers are required, repeated-step orbits are impossible: for a=a, c=−2a the same difference class gets covered twice by one orbit. They occur exactly when −2 is a square, i.e. p≡3 mod8. Also STS size requires p≡1 or3 mod6, hence for primes p>3 the only remaining necessary class is p≡7 mod24. This is **not sufficient**.

## Exact order 31 obstruction and sharp partial packing

For p=7, H={1,2,4}, there is only the one unordered zero-sum triple and its two cyclic orders; the two Fano planes indeed resolve the triangle design.

For p=31, H has 15 labels, 20 distinct unordered zero-sum triples, each of degree 4 and each contributing two orbits. There are exactly SIX perfect matchings. Index the sorted edge list from 0:
```
0 [1,2,28]   1 [1,5,25]    2 [1,10,20]   3 [1,14,16]
4 [2,4,25]   5 [2,9,20]    6 [2,10,19]   7 [4,7,20]
8 [4,8,19]   9 [4,9,18]   10 [5,7,19]   11 [5,8,18]
12 [5,10,16] 13 [7,8,16]  14 [7,10,14]  15 [8,9,14]
16 [9,25,28] 17 [14,20,28] 18 [16,18,28] 19 [18,19,25]
```
The six matchings are
```
[0,7,12,15,19]
[1,5,8,14,18]
[1,6,7,15,18]
[1,6,9,13,17]
[2,4,10,15,18]
[3,6,7,11,16]
```
Let S={1,6,7,15,18}, the five triples of the form a times the cubic-root-of-unity subgroup of H. Every matching uses at least two of these five edges. Their two cyclic orientations provide total capacity 10, hence at most FIVE pairwise disjoint cyclic STS layers (8 would be needed). Sharpness: select the five matchings other than S itself. Each S edge appears twice, once in each orientation; every non-S edge appears once, with one chosen orientation. Thus there is an exact maximum partial packing 5/8. The leftover translation-invariant 2-(31,3,3) design contains no cyclic STS, since its step triples avoid S and all six matchings use S. This is an obstruction already at the first eligible prime beyond 7; it is not an obstruction to non-translation-invariant Steiner resolutions.

## Replay
```js
let p=31,H=[...new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p))].sort((a,b)=>a-b),ix=new Map(H.map((a,i)=>[a,i])),tri=[];
for(let a of H)for(let b of H){let c=(p-(a+b)%p)%p;if(ix.has(c)&&a<b&&b<c)tri.push([a,b,c])}
let masks=tri.map(t=>t.reduce((s,a)=>s|(1<<ix.get(a)),0)),all=(1<<H.length)-1,match=[];
function rec(covered,E){if(covered===all){match.push([...E]);return}let x=31-Math.clz32((~covered&all)&-(~covered&all));for(let i=0;i<masks.length;i++)if(masks[i]>>x&1&&!(masks[i]&covered))rec(covered|masks[i],[...E,i])}
rec(0,[]);let S=new Set([1,6,7,15,18]),freq=tri.map((_,i)=>match.filter(m=>m.includes(i)&&m.some(e=>!S.has(e))).length);
if(match.length!==6||match.some(m=>m.filter(i=>S.has(i)).length<2)||freq.some((x,i)=>x!==(S.has(i)?2:1)))throw Error("mismatch");
```
The search is exhaustive because every matching covers the first still-uncovered difference label by precisely one of its incident triples; recursion removes all three. This gives the finite exact obstruction and matching witness.

## Other S89b corrections
The archived mod-6 claim that H records just the number of odd cycles mod3 stops at n=6. Use ordered sum C3⊕C3, H=3²=9; total odd cycles=2 yet 1+2·2≡5 mod6, not H≡3. The missing disjoint-pair correction is 4. In general H modulo3 is the independence polynomial of literal odd-cycle conflict graph at -1, i.e. the signed independent-set sum; mod4 still reads the parity of the number of individual odd cycles. The all-local-maxima-regular assertion already fails at n=5 (see S89 exact census). This preserves the correct OCF and source correction without elevating numerical 7/21 coincidences into proofs.
