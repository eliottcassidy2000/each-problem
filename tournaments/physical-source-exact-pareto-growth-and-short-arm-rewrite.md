# Exact minimum source growth: three letters multiply by five asymptotically

The [S198 physical positive source grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md) gives the following nonnegative maps on (a,f,e,p), starting at b=(0,0,0,1):
```
O(a,f,e,p)=(a+e,a+2f+e+2p,0,e+p)
Z(a,f,e,p)=(2a+f+e+p,f,e+p,0)
J(a,f,e,p)=(f+p,0,a+e+p,e).
```
The physical cover read U=a+f+2e+2p has row u=(1,1,2,2). The [golden joint budget](https://github.com/eliottcassidy2000/each-problem/commit/1a25383338068f6162c92d5757cf13a5a4b15fed) already beats older scalar-step bounds by using an auxiliary positive potential. Here the exact lower growth rate of the physical source language is **5^(1/3)**, not phi.

## A finite invariant antichain

For length k take all rows u M_1...M_k with M_i in {O,Z,J}, and retain their componentwise minimal distinct rows A_k. Since the matrices are nonnegative, a dominated row stays dominated after multiplication by any common further matrix. Therefore
```
A_(k+1)=Min{rM: r in A_k, M in {O,Z,J}}.
```
Every retained row is an actual word; every eliminated row has an actual retained dominator in the minimizing direction. The exact frontiers through k=7 (each row listed in (a,f,e,p) coordinates) are:
```
0: (1,1,2,2)
1: (2,1,4,3) (2,2,3,3)
2: (3,2,6,5) (4,4,5,5)
3: (5,4,10,9) (6,3,11,9) (6,5,9,9)
4: (9,6,18,15) (10,5,19,15) (10,9,15,15)
5: (15,10,30,25) (18,9,33,27) (18,15,27,27) (20,19,25,25)
6: (25,20,50,45) (27,18,54,45) (30,15,55,45) (30,25,45,45)
7: (45,30,90,75) (50,25,95,75) (50,45,75,75)
```
In particular A_7=5 A_4 exactly. The frontier update is homogeneous, so A_(k+3)=5 A_k for every k>=4. This is an induction over arbitrary word length, not an extrapolation from a finite enumeration.

Multiplying each row by b reads its fourth coordinate. Thus the exact minimum U among all words of length k is
```
m_0=2,
m_(3r)=9*5^(r-1)  (r>=1),
m_(3r+1)=3*5^r,
m_(3r+2)=5^(r+1) (r>=0).
```
Since each row originates from a word, all minima are attained by physical sources. In particular m_k >= lambda^(k+1) with lambda=5^(1/3), and this bound is exact at k=2 mod 3. The limiting kth root of m_k is lambda. The order of letters in a minimizing row product is reversed when read as chronological physical source operations; this does not change the set of words.

## Joint bilinear budget and optimal exponent

All ten positive S198 C2/C3 form matrices P satisfy P>=3 u^T u entrywise (the N matrix has equality at the f,f entry). Therefore for every represented target F=y^T P z with nontrivial source lengths k,l,
```
F >= 3 U(y) U(z) >= 3 m_k m_l >= 3 lambda^(k+l+2).
k+l <= floor(log_lambda(F/3))-2.
```
The exact m_k m_l bound can also be used directly without logs. The two singleton readouts in S198 dominate (15/2)u, so their one-source bounds follow in the same way. This reduces the old leading coefficient 1/log_2(phi)=1.44042 to 1/log_2(lambda)=1.29203 in binary-log depth. It does not assert the per-letter scalar growth is lambda; the sharp physical 4/3 ratio remains untouched.

The new limiting growth base is optimal for a uniform bound in this grammar: each fixed positive bilinear form is bounded above by C U(y)U(z) for a finite constant C, obtained by taking the largest P_ij/(u_i u_j). Take one arm of length k attaining the exact minimum m_k and the other equal to b. Then F=O(lambda^k). Thus no larger uniform exponential base, even with an arbitrary fixed positive prefactor, can hold for every represented pair.

## A sublinear short-arm search bound

There is also an exact length-preserving matrix relation in chronological notation:
```
OJ = JZ   (i.e. J composed with O equals Z composed with J).
```
This follows by expansion of the three displayed maps. Replacing JZ by OJ strictly decreases lexicographic order under O<Z<J and keeps the actual final response fixed. Repeating terminates in a word avoiding JZ; both sides are physical recipes. No uniqueness or complete presentation is asserted.

The count c_k of length-k ternary words avoiding JZ satisfies c_0=1, c_1=3, c_k=3c_(k-1)-c_(k-2). Indeed among attempted extensions, the forbidden ones append Z to a word ending in J, and such words are in bijection with all allowed words of length k-2. Equivalently c_k=F_(2k+2) with Fibonacci F_0=0,F_1=1, exponential base phi².

The shorter arm can be enumerated among these words up to half the joint bound, taking at most O(F^(log(phi)/log(lambda))) candidates, where the exponent is **0.8969811535**. This is genuinely sublinear in the numerical target, but still exponential in its binary length, and says nothing about the cost of finding the other physical source. It is neither a universal Chan-Pak coverage result nor a full membership-runtime bound.

## Reproducible finite check

```js
const A=[
 [[1,0,1,0],[1,2,1,2],[0,0,0,0],[0,0,1,1]],
 [[2,1,1,1],[0,1,0,0],[0,0,1,1],[0,0,0,0]],
 [[0,1,0,1],[0,0,0,0],[1,0,1,1],[0,0,1,0]]
];
const mul=(r,M)=>M[0].map((_,j)=>r.reduce((s,x,i)=>s+x*M[i][j],0));
const key=r=>r.join(',');
const min=rows=>{
 const uniq=[...new Map(rows.map(r=>[key(r),r])).values()];
 return uniq.filter(r=>!uniq.some(s=>s!==r&&s.every((x,j)=>x<=r[j])));
};
let bank=[[[1,1,2,2]]];
for(let k=1;k<=7;k++)bank.push(min(bank[k-1].flatMap(r=>A.map(M=>mul(r,M)))));
const canon=rows=>rows.map(key).sort().join(';');
if(canon(bank[7])!==canon(bank[4].map(r=>r.map(x=>5*x))))throw Error('frontier invariant');
const minima=bank.map(rows=>Math.min(...rows.map(r=>r[3])));
if(minima.join(',')!=='2,3,5,9,15,25,45,75')throw Error('minimum');
const J_O=A[2].map(r=>mul(r,A[0]));
const Z_J=A[1].map(r=>mul(r,A[2]));
if(JSON.stringify(J_O)!==JSON.stringify(Z_J))throw Error('rewrite');
```

The mechanism differs from a common linear potential: it keeps the finite collection of mutually nondominating row observers and a period-three scale. The remaining missing piece is the existential physical partner for each absolute prescribed odd target, not a modular or size budget alone.
