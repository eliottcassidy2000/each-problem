# Collatz reciprocal product: exact density of least r-step inverse representatives

**R000 research source.** [Riemann-8K](https://github.com/waltonfuture/Riemann-8K), README and [paper v1](https://arxiv.org/html/2612.32252v1), §§1–7 and appendices A–E, read. Its reciprocal-product bridge in §2.2 suggests examining exactly which factors are needed in a Collatz multiplicative correction. Its Appendix D finite-portfolio read has a distinct collision test below. We do not independently certify the underlying RH formalization or dataset proofs. The following arguments are independent of that formalization. Peer Opus's [guarded FRACTRAN inverse-fiber bank](https://github.com/eliottcassidy2000/each-problem/commit/30aa13c8fa09a08a812fed541a21e428cef35832) likewise retains actual inverse words; here we weight the least physical representative per fiber.

## Theorem
Let F(x)=(3x+1)/2^v_2(3x+1) on positive odd integers. Let U be the positive odd integers not divisible by 3. For r>=1 let M_r contain the smallest element of every nonempty F^r fiber on U. M_r is eventually periodic, and its natural density delta_r has an exact finite residue-DP formula below. In particular delta_10=6409607/67108864.

If x_0,...,x_{k-1} is any distinct positive odd orbit prefix, there is an absolute-for-r constant C_r independent of the seed and length such that
```
prod_{j<k}(1+1/(3x_j)) <= C_r (1+k)^(delta_r/3).
```
For a distinct prefix with x_k>=x_0 and total dyadic exponent A_k=sum_{j<k}v_2(3x_j+1), this implies
```
A_k log 2-k log 3 <= (delta_r/3) log(1+k)+log C_r.
```
Thus a larger negative logarithmic drift forces a drop, for this distinct-prefix regime. This does not prove that such drift occurs on every orbit.

## Proof, residue inverse
For target z in U, an inverse step is (2^v z-1)/3 with v>=1, where 2^v z=1 mod 3, and exclude 2^v z=1 mod 9 to stay in U. There is always a legal v<=4: the two smallest exponents of the correct parity differ by 2, and at most one gives divisibility by 9. Oddness, positivity and the *exact* valuation v follow immediately. Iterating this choice gives an r-step preimage with total S<=4r.

Any reverse word v_1,...,v_r yields
x=(2^S z-B)/3^r,
B/2^S=sum_{i=1}^r 3^(i-1)/2^(v_1+...+v_i) <= (3/2)^r-1 = K_r.
If z>2K_r, every word with total greater than 4r gives x>2^(4r)z/3^r, exceeding the greedy witness; likewise any word with total S'>S yields x'>x on that range. Hence minimizing S then maximizing B selects the true smallest positive physical preimage. Legality for a fixed word depends only on z mod 3^(r+1): each inverse step divides by exactly one factor of 3 in the affine expression, and keeps the quotient nonzero mod 3. No information is lost by reducing the target before calculating each next residue, provided the precision decreases with the remaining depth.

Let S_0(z)=B_0(z)=0 for the unit residues mod 3. At depth r, on the unit residues mod M=3^(r+1), try v=1,...,4r. Set a=2^v z mod M, require a=1 mod3 and y=(a-1)/3 nonzero mod3. Use child (S_{r-1}(y),B_{r-1}(y)); compare
```
S=v+S_child, B=2^S_child+3 B_child
```
in order of smaller S, then larger B. The child is the minimum-total word for its own residue; replacing any child by a lower S or equal S larger B improves the parent's objective. The cap 4r follows from the greedy argument, so this dynamic program does not discard the winning word. Note S_r alone suffices for density.

Each of the 2*3^r unit residues mod M has precisely one odd representative mod 2M. For all sufficiently large z in this progression, its least preimage is the above affine function, forming one progression of spacing 6*2^S_r(z). Different target classes cannot overlap in the images, since each starting x has exactly one F^r(x). The finitely many initial exceptions change neither the density nor the eventual periodicity. Thus
delta_r = sum_{z mod 3^(r+1), 3∤z} 1/(6*2^S_r(z)).
The sets M_{r+1} are nested inside M_r: any smaller r-step rival remains a rival at r+1. This proves nonincreasing density, not a proved zero limit.

| r | density delta_r | product exponent delta_r/3 |
|---:|---:|---:|
| 1 | 9/32 | 0.093750000 |
| 2 | 61/256 | 0.079427083 |
| 3 | 419/2048 | 0.068196615 |
| 4 | 1463/8192 | 0.059529622 |
| 5 | 5181/32768 | 0.052703857 |
| 6 | 37065/262144 | 0.047130585 |
| 7 | 133481/1048576 | 0.042432467 |
| 8 | 60401/524288 | 0.038401922 |
| 9 | 1756777/16777216 | 0.034904023 |
| 10 | 6409607/67108864 | 0.031836862 |

## Proof, orbit product
Omit x_0 if it is divisible by 3, and omit the last r positions of a finite prefix. Every remaining x is in U and its r-step image occurs in the given distinct prefix, so those images are distinct. Replacing each x by its least r-preimage therefore gives distinct elements of M_r, all <= their originals. If a_j is the j-th smallest element of M_r, periodicity gives a_j=j/delta_r+O_r(1); hence sum_{j<=k}1/a_j=delta_r log(1+k)+O_r(1). Omitted factors cost at most (4/3)^(r+1). Now log(1+t)<=t proves the product bound. Telescoping the exact accelerated update gives x_k/x_0=3^k 2^(-A_k) prod(1+1/(3x_j)), proving the drift fence. At depth 10 the exponent is approximately 0.031836862, compared with 1/6 from merely distinct odds, 1/9 from coprime-to-three odds, and 3/32 from one-step inverse representative density. The bound concerns the actual integer orbit, not independent parity samples.

## Replay
The density DP ran through r=10. An independent forward census on all odd x<=299999, 3∤x, found 84,374 / 71,484 / 61,377 / 53,574 / 47,429 / 42,410 distinct target minima at r=1,...,6 with z>2K_r, all equal to the affine DP predictions. A direct separate r=2 progression check had 71,485 least preimages below 300000, zero mismatches, density 61/256. Reproduce the densities (ordinary JS; exact integer modular doublings, no large inverse-word exponentiation):
```js
let prev=new Uint8Array(3);
for(let r=1;r<=10;r++){
  let M=3**(r+1), arr=new Uint8Array(M); arr.fill(255);
  let hist={};
  for(let z=1;z<M;z++) if(z%3){
    let a=z,best=255;
    for(let v=1;v<=4*r;v++){
      a=2*a%M; if(a%3!==1) continue;
      let y=(a-1)/3; if(y%3===0) continue;
      best=Math.min(best,v+prev[y]);
    }
    if(best>4*r) throw Error('no greedy witness');
    arr[z]=best; hist[best]=(hist[best]||0)+1;
  }
  const H=Object.entries(hist), max=Math.max(...H.map(([s])=>+s));
  let num=H.reduce((n,[s,c])=>n+BigInt(c)*(1n<<BigInt(max-+s)),0n),
      den=6n*(1n<<BigInt(max));
  function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
  let g=gcd(num,den);
  console.log(r,String(num/g)+'/'+String(den/g),hist);
  prev=arr;
}
```

## Separate portfolio observation from Riemann-8K Appendix D
For two four-draw banks, let U,V count failures. The probability all selected k,l draws fail, sampled without replacement within each bank, is E[binom(U,k)binom(V,l)]/[binom(4,k)binom(4,l)]. The full 25 entries for 0<=k,l<=4 recover the joint histogram by two independent triangular binomial inversions. But even all allocations of at most four total attempts (15 entries including zero budget) leave an exact ten-dimensional nullspace. A literal ambiguity: put signed mass (-1)^(i+j) binom(3,i)binom(2,j) at (U,V)=(1+i,2+j), 0<=i<=3, 0<=j<=2. Positive and negative parts each have mass 16; normalize each to one. Every binomial moment with k+l<=4 agrees by finite differences (k<3 or l<2), but the pooled eight-draw failure mass at (4,4) differs by 1/16. This is an exact sample-bank obstruction, not an assertion about the actual dataset, whose pooled coverage is separately reported.

## Three source roots
- [Flat/ramp Zeckendorf tetrahedron](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/flat_ramp_zeckendorf_tetrahedron_20261207/README.md): finite smoothing preserves a signed endpoint, but dense seam locking forces the unsmoothed line; two complete ternary codes have different positivity.
- [Fourier compression selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fourier_compression_selector_20261207/README.md): uniform binary-linear Hamilton sketch may lose only global reversal over odd moduli; actual legal exterior matters.
- [Golden quintic Moore simplex](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/golden_quintic_moore_simplex_dimensions_20261207/README.md): quintic collapses pentagon modes, preserves Petersen adjacency up to constant channel; 61 is also a simplex-alphabet first hole, not an implication.

Next: can delta_r be forced to zero quantitatively, without using a stochastic branch model? Even that would only make the actual correction subpolynomial and would still require a deterministic drift or first-hit argument.
