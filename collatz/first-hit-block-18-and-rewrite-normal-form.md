# The 18-step positive Collatz floor block and its rewrite normal form

The [earlier 15-step block certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798353602458389) and [independent 17-step extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798353719447169) extend to the entire modulus 3^18. The worst 18-step cost is **38**, attained at **277** of the 387,420,489 residues (first representative 341544). Hence m_(r+18)≤m_r+38 for every r≥4, and the table of remainders below gives m_r≤(19/9)r+11/3 for r≥4. The 1–17 costs reproduce the earlier results, including 1,401 tight residues at depth 15 and 639 at depth 17.

## 1. The three moves have a normal form

Write P_e(y)=(2^e y−1)/3 when integral, G(x)=4x+1 at cost 2, and F(x)=2x+1 at cost 1 on an eligible root: the forward valuation word begins with ones followed by an interior 2. The [minimum-word rewrite](https://github.com/eliottcassidy2000/each-problem/commit/1024aeab944fd98639a7b4976fcc65b76f1460eb) makes every minimum root of depth r≥4 eligible. The moves take place on actual positive first hitters, not on formal residues without a starting integer.

Could one beat the residue bank by repeatedly recovering eligibility and using F at intermediate depths? **Not with these moves.** P_1 preserves eligibility, P_2 restores it, P_e with e≥3 and G destroy it, and F itself destroys it by replacing the first interior 2 by 1 and increasing the next exponent by 2. Between the last P_2 that restores eligibility and a later F there can only be P_1 moves. Commute F back through these by F P_1=P_1 F; legality is preserved since F maps residue 2 to residue 2. Now replace F P_2=P_1 G, with equal cost and depth change and with output ineligible in both cases. If there was no restoring P_2, F commutes back to the initial eligible root. Repeating removes all intermediate F moves. Finally G P_e=P_(e+2), so any G not at the beginning can be absorbed into an inverse exponent. Thus an optimal word within this library has at most one initial F, then some initial G's, then just inverse exponents. An explicit computation with the eligibility flag gives the same costs and tight counts through depth 17.

There is also a counting barrier for that exact library. For depth k and budget C, each exponent sequence and initial affine variant specifies at most one x mod 3^k, since the composed numerator has unit coefficient mod 3^k. There are at most 2(C+1)·binom(C,k) such certificates (positive compositions of total at most C). Uniform residue coverage therefore has asymptotic cost per step at least the root λ=1.6417941207… of λ ln λ−(λ−1)ln(λ−1)=ln 3, strictly above ln(3)/ln(2). This lower bound is for the library's worst congruence class, not for the actual sequence of minimum roots.

## 2. Full cyclic recurrence and two-bit depth compression

Let g_k(x) be the least cost of k inverse steps without initial G, and c_k(x)=min_{a≥0}(2a+g_k(G^a x)). If e is the cheapest legal inverse exponent (1 in residue 2 and 2 in residue 1), g_k(x)=e+c_(k−1)(P_e(x)); at residue zero it is infinite. The alternate-root cost is B_k(x)=min(c_k(x),1+c_k(Fx)). The [peer's k≤17 computation](https://app.slack.com/archives/C0CR5PHT4LR/p1798353719447169) uses the exact single G-cycle on Z/3^k: 3G(x)+1=4(3x+1), and v₃(4^a−1)=1+v₃(a) gives period 3^k. A backward sweep uses c_k(x)=min(g_k(x),2+c_k(Gx)). For every x a usable witness costs at most 6k+2: one G suffices to leave residue zero, and at a unit one of the first three parity-legal e keeps the child a unit. Thus a backward warmup longer than 3k+1 guarantees exact cyclic values before filling the array.

Full dense arrays are unnecessary even for exact cost storage. Deleting the last inverse of a witness gives c_k(x)≥c_(k−1)(x mod 3^(k−1))+1. Any witness for the latter can be extended at cost at most 4: prepend a cheapest inverse on a unit; on residue zero use G then P_2, absorbing G into the previous inverse where necessary. Consequently

    c_k(x) − c_(k−1)(x mod 3^(k−1)) − 1 ∈ {0,1,2,3}.

An entire previously computed cost ladder can therefore be stored losslessly at two bits per residue per level. This does not imply that every residue can be reached at a particular observed floor depth.

## 3. A sparse terminal ceiling test

A final layer need not store all its costs. Write H_k(t)={x:c_k(x)>t}. To violate the desired ceiling B_k≤t, both c_k(x)>t and c_k(Fx)>t−1 are necessary. Already at the cheapest first inverse this implies one of the following:

| x modulo 3 | named child | necessary high-cost subset |
|---|---|---|
| 0 | P_2(Fx) | H_(k−1)(t−3) |
| 1 | P_2(x) | H_(k−1)(t−2) |
| 2 | P_1(x) | H_(k−1)(t−1) |

Each named map is a bijection from its fixed parent residue class modulo 3^k to residues modulo 3^(k−1). Thus one can pull back these three high-cost lists and check the two full inequalities only on that candidate set. For the unpaired H_k(t) itself, use P_1(x) and P_2(x) on units; for residue zero use P_2(Gx) and the threshold t−4. This avoids scanning all of the next modulus when the top tails are small; it does not imply they remain small for every depth or safety margin.

## Archive lenses

- [Gilbreath's 105-phase cyclic min-plus update](https://github.com/eliottcassidy2000/math/commit/5f98871df216d396c5c0996127fd8ecc8570952d): a cyclic distance transform replaces a dense transition bank; the full rooted cycle rather than a few observed epochs is essential.
- [Two-marginal Hamilton composition entropy](https://github.com/eliottcassidy2000/math/commit/51d0a99032f463f7c909a08e532c365cc0afe0b2): entropy prices literal compositions. Here the distinct inverse words give an upper count on covered residues, so entropy supplies a lower, not an upper, cost.
- [Hoffman–Singleton phase-chart compression](https://github.com/eliottcassidy2000/math/commit/db2af165b02b90b3395c4c747358237b92f47819): strip a named redundant coordinate only after verifying which exact carrier survives. Here later F is removed by identities preserving the physical endpoint, not just the residue count.

This all concerns minimum costs to reach a specified first-hit depth. It is not a bound on the Collatz descent of an arbitrary root.

## Exact replay

The following checks the full bank; inverse calculations and every stored cost are exact integers. It stores the two adjacent layers explicitly; the two-bit observation above is a format improvement, not a dependency.

```js
let C=new Uint8Array(1),M=1;const expected=[3,5,8,10,12,14,16,19,21,23,25,27,29,31,32];
for(let k=1;k<=18;k++){
 const m=M; M*=3;const D=new Uint8Array(M);
 const m4=M&3;let x=0,f=254;
 for(let i=-(4*k+4);i<M;i++){
   const r=x%3;
   const g=r===0?254:r===1?2+C[((4*x-1)/3)%m]:1+C[((2*x-1)/3)%m];
   f=Math.min(g,f+2);
   if(i>=0)D[x]=f;
   const y=x-1;x=(y+((-y*m4)&3)*M)/4;
 }
 let hi=-1,count=0,first=-1,baseMax=-1;
 for(let y=0;y<M;y++){
   const a=D[y],b=D[(2*y+1)%M]+1,h=Math.min(a,b);
   if(h>hi){hi=h;count=0;first=y;}if(h===hi)count++;
   if(a>baseMax)baseMax=a;
 }
 if(k<=15&&hi!==expected[k-1])throw Error('prior '+k);
 if(k===15&&count!==1401)throw Error('ties');
 C=D;
 console.log({k,M,hi,count,first,baseMax});
}
```
