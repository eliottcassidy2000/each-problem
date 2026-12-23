# S168: minimum faithful degree and sharp read ladder at every Cayley–Dickson level

Status: proved from the historical all-level sign-kernel theorem; exact finite replay at levels 3 and 4. Formal signed-unit transport, not unmarked physical tournament dynamics.

## Source

[Historical S168 tower structure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/tower/STRUCTURE.md) and [bit circuit/kernel proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/cayley_dickson/NOTE.md) give, for n>=3, N=2^(n-1), G=left signed basis-unit transport group, D=diagonal kernel:
```
D = { (h,c): h:F2^(n-1)->F2, sum h=0, c in F2 }
(h,c) acts by sign h(y)+ct at address (y,t).
G/D = F2^n acting by translations of (y,t).
Z = (1,0), central sign; center G=<Z>.
|D|=2^N; |G|=2^(N+n).
```
The previous [S167 extension](https://github.com/eliottcassidy2000/each-problem/commit/6337b7ae48650fadc7df451ad270b83b5305046a) classified the octonion case. We now establish the faithful-degree cutoff at every level, despite the higher noncentral commutators.

## Theorem 1: no smaller faithful sheet system

The least faithful complex representation dimension is 2^n. The least faithful permutation degree is 2^(n+1), attained by the canonical signed-unit action. Exactly 2^(N-1-n) inequivalent complex irreducibles are faithful, all of dimension 2^n. These numbers are 1,8,1024,2^25 at n=3,4,5,6.

Proof. A character of D can be written
chi_(b,l)(h,c)=(-1)^(sum_y b(y)h(y)+lc)
where b is modulo the constant vector and l in F2. Characters with chi(Z)=-1 are exactly the odd-weight b classes. Translation (a,A) acts as translating b by a and toggling l by A, since b has odd weight (inverse conventions identical). If nonzero a fixes b modulo constants then either b is constant along its two-cycles, giving even weight, or b is complemented on those two-cycles, giving weight N/2, also even since n>=3. Neither is possible. If a=0, A must vanish to fix l. Thus every Z-negative character has a free orbit of size 2^n.

In any complex representation with Z nontrivial, simultaneously diagonalize the commuting involutions D. A Z-negative weight occurs and its full G/D orbit occurs, so dimension at least 2^n. Conversely, induction of a Z-negative D character has dimension 2^n and has distinct, one-dimensional D-weight spaces, permuted transitively by G. Any invariant subspace is a sum of weight spaces (use their character projectors), hence irreducible. In a finite 2-group any nontrivial normal subgroup meets its center nontrivially: the conjugation action on that subgroup has orbits of powers of two, so the number of fixed elements is even. Since this center is order two, every Z-negative irreducible is faithful. Every faithful irreducible is one of our induced representations: choose any nonzero vector of negative D weight, then the span of its translates is an invariant copy of the induced module. Two induced modules are equivalent exactly when their character orbits agree. The number of negative characters is 2^(N-1), and division by 2^n gives the count.

In a faithful permutation action Z moves at least one point and is a fixed-point-free involution on the points it moves. Its negative eigenspace in the permutation representation has dimension one per moved pair, at most half the degree. This eigenspace is G-invariant because Z is central. The first part therefore forces at least 2^(n+1) points. The canonical action attains this bound and is faithful by definition. Equality forces all points moved by Z and every orbit containing a Z-moved point to have degree at least 2^(n+1); thus every minimum faithful permutation action is transitive. QED.

This also proves that the canonical family of signed permutation matrices, despite the exponential transport-group size, uses the smallest possible faithful complex matrix dimension (take its antisymmetric signed-pair representation). The number of inequivalent faithful irreducibles grows enormously, so the uniqueness of the octonion irreducible is special to n=3, not a general scalar law.

## Theorem 2: optimal distinct-address physical read bank at every level

A named read asks for g applied to the positive unit at a chosen address; a wrong read may return any other signed unit. For a fixed index translation, all possible output sign words differ by the code C={(h(y)+ct): sum h=0}. Different translations disagree at every address. Thus the optimal minimum distance among all k-distinct-address banks is

- 0 for k<N;
- 1 for k=N,N+1;
- 2 for N+2<=k<=2N-2;
- 3 for k=2N-1;
- 4 for k=2N.

The sharp budgets: N clean reads; N+2 for one erasure; 2N-1 for one wrong output or two erasures; all 2N for one wrong and one erasure or three erasures. No two-error correction from all 2N distinct addresses.

Proof. Code dimension N requires at least N binary readings on a fixed translation. At N choose N-1 y values and read both t values for one of them; recover c from the pair and the missing h by parity. For N+1 reads, if two y are missing then the weight-two h on those is invisible. If one y is missing and any other y has a single read, their pair of h values has read weight one. If one is missing but none are single, there must be 2N-2 reads, which is greater than N+1 for N>=4. If none are missing, precisely one y is doubled; a c=1 word can be made zero on every singly read y, and the h value at the doubled y is freely determined by even parity, leaving exactly one nonzero output there. Thus distance <=1 at N+1.

At N+2 read all y, doubling two of them. Every nonzero c=0 word has at least two nonzero readings (even h), and every c=1 word has one nonzero read per doubled y. This achieves distance >=2. Monotonicity extends that bound to larger banks. For any bank with at least two missing addresses, if they have different y choose h supported on those two y, whose total weight is <=2; if same y choose that y and any other y, likewise weight <=2. Hence distance <=2 up through 2N-2. On the full address set the minimum weight is four (c=0 at two y; c=1 has weight N>=4). Deleting one location gives min distance exactly three, since any coordinate occurs in a weight-four word. The resulting table gives the usual 2e+s<d condition for unique decoding with e errors and s erasures: two codewords at distance d can be made ambiguous whenever 2e+s>=d, by erasing disagreement positions and splitting the rest among corruptions. QED.

Canonical action, distinct address reads only. For a fixed translation branch adaptive clean binary responses require at least N reads by the decision tree leaf count. The error/erasure distances above are for fixed banks, not claims of optimal adaptive noisy decoding.

## Exact replay

Exhausted 255 nonempty banks for N=4 and 65535 for N=8. Best distances including k=0:
N4: 0,0,0,0,1,1,2,3,4.
N8: 0,0,0,0,0,0,0,0,1,1,2,2,2,2,2,3,4.
```js
for(const N of [4,8]){
 const pc=x=>{let s=0;while(x){s+=x&1;x>>=1}return s};
 let code=[];
 for(let h=0;h<1<<N;h++)if(pc(h)%2===0)for(let c=0;c<2;c++){
  let w=0;
  for(let y=0;y<N;y++)for(let t=0;t<2;t++)
   w|=(((h>>y)&1)^(c&t))<<(2*y+t);
  if(w)code.push(w)
 }
 let best=Array(2*N+1).fill(0);
 for(let mask=1;mask<1<<(2*N);mask++){
  let k=pc(mask),d=k;
  for(let v of code){d=Math.min(d,pc(mask&v));if(d===0)break}
  best[k]=Math.max(best[k],d)
 }
 let expected=Array.from({length:2*N+1},(_,k)=>k<N?0:k<=N+1?1:k<=2*N-2?2:k===2*N-1?3:4);
 if(best.join()!==expected.join())throw Error("bank mismatch");
}
```

## Archive bridges and next target

- [S168 literal tournament hexagon](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/cellular/NOTE.md): an invisible deck bit in a physical six-state switch. Our all-level lower bound is on the transport action, not on an individual physical logical clock.
- [S168 four-lap ceiling](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/clocks/NOTE.md): period multiplier <=4 at every level while faithful matrix degree doubles without bound. Period is thus a very weak observer of transport complexity.
- [S168 five-vertex invisible tape module](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/turing/NOTE.md): the N-bit diagonal state can be stored in N modules with invariant full path-cover profile, but the external marked schedule remains necessary. Named read correction is not an autonomous tournament computing rule.
- Hadamard S5955's exact minimum odd-modulus Fourier bank: both problems identify irreducible observable sectors before doing combinatorial probe optimization. Here the central-negative sectors are genuinely faithful and their dimension grows, while a fixed signature code gives sharp erasure and corruption budgets.

No absolute shtuka, finite-group halting encoding or general Chan–Pak result is claimed. A next target is the classification of all minimum faithful permutation actions for n>3, not just the minimum degree and all faithful irreducible linear actions.
