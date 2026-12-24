# First excess in r alternating lanes: exact three-state seam, and maximizers for r<=6 or large radix

Source: [December 22 first-excess two and three lanes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_first_excess_two_three_lanes/README.md). It proves r=2,3 and reduces large radix at fixed r to finding the best central word. Here that residual problem closes in an explicit uniform regime r up to almost twice b, and yields the full result for r=4,5,6 by finite remaining checks.

Let b>=3, m=2b-1, C=binom(m,b-1), D=binom(m,b-2), M=b^r+1. The first-excess residue F(t) is the weighted digit-sum fiber mod M, weight product of binom(m,k_i). The source's central words are c_i=b-1 or b. Let epsilon_i=c_i-(b-1), with the twist epsilon_r=1-epsilon_0. Write t(epsilon)=number of changes between consecutive bits including the twisted seam, so t(epsilon) is odd and the largest possible is r if r is odd, otherwise r-1.

**Theorem.** Under
C>=r-1, C-D > m+2(r-1)+3*2^r, and 2(C-D)>3*2^r*m,
the global first-excess maximizers are exactly the central words with maximal t(epsilon): alternating with no defective seam at odd r (two residues), and precisely one defective seam at even r (2r residues). These are complete twisted-rotation orbits. In particular the conclusion holds for every fixed r at sufficiently large b, and uniformly for r<= (2-epsilon)b, any fixed epsilon>0, as b→infinity (with r>=2). For r=4,5,6, it holds for **all b>=3**, by the explicit small-radix checks below.

Define the reversal permutation P swapping the first and third coordinates, and
A=[[1,C,0],[0,C,1],[0,D,m]], B=A P.
The maximal fiber is exactly tr(B^r) at odd r and tr(B^r P) at even r, throughout the theorem's regime. The source's binary radix remains exceptional: all central words are maxima at the first odd excess m=3.

## Carry chart with no loss of names

Given central c and a contributing digit vector k, their difference has unique integer carries u_i satisfying k_i-c_i=b u_(i+1)-u_i and u_r=-u_0. This follows by fixing u_0 to minus the integer wrap (difference of sums divided by M) and peeling the digits mod b. Conversely these equations telescope to the correct residue. If U is the largest |u_i|, then bU<=U+b (because |k_i-c_i|<=b), so U<=b/(b-1)<2. Every carry is -1,0,1. Enumerating the legal digit k=c_i+b u_(i+1)-u_i at bit0 gives matrix A, and at bit1 gives P A P. Closing the anti-periodic carry yields the exact twisted trace tr(A_(epsilon0)...A_(epsilon(r-1)) P), with A0=A,A1=PAP. Thus the entire central fiber may be computed by a literal 3x3 product of r matrices, rather than searching up to 2^r neighboring integer digit choices.

## Dominant defect atoms

The all-zero carry path gives C^r. A path with exactly one nonzero carry site must enter this carry from 0 with weight1, then return to0. The return weight is C if the adjacent bits change, D if they do not (including the twist at the boundary). Hence the entire grade-one contribution is
C^(r-2) [t C+(r-t) D].
All other paths have at least two nonzero carry sites. They cannot be entirely nonzero: their sign would never change, since the direct -1 to +1 and +1 to -1 entries are both zero, contradicting the anti-periodic seam. If these sites are in a single run or multiple runs, there are at least two distinguished edges: an entry from zero of weight1 and either a nonzero-to-nonzero edge of weight <=m or a second entry of weight1. All other edges have weight <= C. Thus each such path has product at most m C^(r-2). Every row has at most two nonzero entries, so there are at most 3*2^r carry paths total, including the all-zero and grade-one paths. The remainder is nonnegative and bounded above by 3*2^r*m*C^(r-2).

The next candidate t below maximal is smaller by at least two. Its grade-one loss is at least 2(C-D) C^(r-2), more than the entire remainder bound under the stated condition. No other central pattern can tie or win. The exact twisted rotation (digit rotation with complement of wrapped coefficient) acts transitively on maximal-t words: at odd r choose first sign (two); at even r choose the one unchanging seam and first sign (2r), and a full loop complements the word. Hence all those words have the same fiber. For the alternating representative the product simplifies to B^r followed by P only when r is even.

The archive's noncentral exclusion applies if (r-1)/C<=1, D+m<=C, C-D>m+2(r-1)+3*2^r. These follow from the displayed hypotheses and exclude every noncentral address strictly below C^r. This completes the global result in the stated regime. Since C-D=2C/(b+1) has exponential rate 4^b and only polynomial loss, the inequalities hold uniformly for r<=(2-epsilon)b, for every fixed epsilon>0 and sufficiently large b. The bounds for fixed r persist as b increases, since C-D grows by factor 2(2b+1)/(b+2)>2 and m grows by a factor <2.

## Small-radix completion for r=4,5,6

The large-radix hypotheses start at b=7,8,9 respectively. Independent literal convolution of each residue for b=3..6 at r4, b=3..7 at r5, b=3..8 at r6 (15 cases) verifies that the alternating representative attains the maximum and the number of maxima is exactly 8,2,12 respectively. Since twisted rotation guarantees all maximal-t central words tie, this also proves uniqueness of their orbit.

```js
function choose(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
function check(b,r){
 let M=b**r+1,m=2*b-1,a=Array.from({length:m+1},(_,k)=>choose(m,k)),f=Array(M).fill(0n);f[0]=1n;
 let p=1;for(let i=0;i<r;i++){
  let g=Array(M).fill(0n);
  for(let t=0;t<M;t++)if(f[t])for(let k=0;k<=m;k++)g[(t+k*p)%M]+=f[t]*a[k];
  f=g;p*=b;
 }
 let best=f.reduce((x,y)=>x>y?x:y),maxCount=f.filter(x=>x===best).length,sum=0;
 for(let i=0;i<r;i++)sum+=(b-1+i%2)*b**i;
 if(best!==f[sum%M]||maxCount!==(r%2?2:2*r))throw Error("exception");
}
for(let r=4;r<=6;r++)for(let b=3;b<r+3;b++)check(b,r);
for(let r=4;r<=6;r++){
 let b=r+3,C=choose(2*b-1,b-1),D=choose(2*b-1,b-2),m=BigInt(2*b-1),p=2n**BigInt(r);
 if(BigInt(r-1)>C||C-D<=m+2n*BigInt(r-1)+3n*p||2n*(C-D)<=3n*p*m)throw Error("threshold");
}
```

The matrix formula determines exact maxima by integer arithmetic without writing a separate long multinomial at r4,5,6. It also provides a fixed-order recurrence for maximal values with b fixed wherever the proven regime applies. No claim that the conclusion persists at arbitrarily large r for fixed nonbinary b.

Three archived roots: [antipodal contact-word height inversion](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1), [central-binomial arithmetic edge](https://github.com/eliottcassidy2000/math/commit/8f9a8cc715ad36ea8f67272e95957befe40504e6), [C5 group-algebra character bridge](https://github.com/eliottcassidy2000/math/commit/072cd911c3a6c36b9b040c9d142bb21b8baf1d55). Riemann's fixed-winding antipodal path-state compression (76edf5191b365966ef9b2f5aec8ad2a413cd2bc8) is complementary: in this anti-periodic radix problem the three states are actual bounded integral carries, with a single marked nonzero carry supplying the leading deviation from a central word. This first-excess statement differs from the preceding exact slow Fourier orbit at large copy count.
