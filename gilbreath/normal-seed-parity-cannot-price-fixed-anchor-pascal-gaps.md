# Even normal raw parity does not determine fixed-anchor Pascal gaps

[The dyadic block criterion](https://github.com/eliottcassidy2000/each-problem/blob/2aaf961fdd5fe1691f5ae4e794b7d874a58a3d97/gilbreath/cap-six-wall-dyadic-parity-blocks-and-thue-morse-obstruction.md) asks whether a fixed anchor's Pascal diagonal has bounded gaps between its ones. Raw runs are not enough, nor is the limiting frequency of **every** finite raw word.

**Theorem.** There are binary normal parity tapes whose left Pascal diagonal has gap at most three between ones, and binary normal tapes whose diagonal has unbounded gaps. In both cases the parity can be supplied by an explicit-form safe capped wall. Here normal means every finite binary word of length l has limiting frequency 2^(−l), counting overlapping occurrences.

## Bounded gaps with a normal raw tape

Split the raw bits into pairs P_b in F2² and prescribe independent uniform nonzero vectors R_b in F2². Define P to be the submask Möbius transform of R in its index. The inverse transform is the same, so the b-th pair of Pascal outputs is T₂(R_b), nonzero. Thus the maximum gap is at most three.

To prove raw normality, fix a dyadic block length L of pairs. For macro-index m, write the output raw block of L pairs as the finite low-digit Pascal transform of the L-vector with coordinates
```
W_m(j) = XOR of R_(aL+j) over a submask m,   0≤j<L.
```
For every nontrivial additive character of F2², a uniform nonzero R has expectation −1/3. Consequently a character of W_m that is nontrivial somewhere has expected magnitude at most 3^(−2^popcount(m)). For two different macro-indices of weight at least t, every nontrivial joint character has magnitude at most 3^(−2^(t−1)): if both characters are active at the same low index, take a bit present in one macro-index and not the other. At least half the submasks on that side then contribute independent R's with nonzero characters and cannot cancel. If only one side is active at a low index, use all its submasks. The invertible low-digit transform preserves these bounds for the actual raw blocks.

Among the first M macro-indices only an O(M^(−c)) fraction have weight <(log₂ M)/4, for some c>0, by the binomial lower-tail bound. Finite Fourier inversion gives empirical frequency error tending to zero for any fixed L-word of pairs: the mean tends to uniform and the variance is O_L(M^(−c')) for some c'>0 (discard pairs involving a low-weight index or equal indices, and use the joint character bound on the rest). Choose M_j=j^K with K large enough for summability; Chebyshev and Borel–Cantelli give almost sure convergence there. Since M_(j+1)/M_j→1, squeeze between consecutive sample sizes to get convergence for all M. Count short words wholly inside each aligned block and then let dyadic L grow: boundary starts have density at most (word length−1)/L. Thus P is normal over the four-letter alphabet. By counting separately at even and odd starts, the raw binary tape is normal.

For unbounded gaps, take p_i independent fair bits. On each finite prefix the Pascal transform is invertible, so its output bits separately form an iid fair sequence. Almost surely the input is normal and the output has arbitrarily long zero blocks. Both constructions admit any prescribed finite raw prefix (conditioning fixes finitely many of the independent R's, or finitely many p bits, without changing the asymptotic arguments). For either tape, if the first Pascal one is at j, then p_0,…,p_(j−1) are zero and p_j=1. Define normalized off-wall heights to be zero before j and 2−p_i from j onward. The first off-wall fold is binary, and its initial left driver was already at most one. Hence the supplied wall (leading 1, then twice those heights) is safe, though only the bounded-gap model has a finite high-bit certificate under the [known-parity criterion](https://github.com/eliottcassidy2000/math/commit/0b381982b3710c7322128f2e78e84edd1f646a1c). This rules out an approach based just on fixed-word frequencies, even granting the strongest fair-frequency conclusion. It does not assert normality of the prime tape.

## Fixed-anchor diagnostics on actual primes

Let q be the diagonal of the prime-label residues p_i=(prime_i−1)/2 mod 2, starting at prime 3. Starting a places later changes that diagonal to (1+S)^a q; taking a fixed difference depth at the *same* anchor merely shifts the time series. The conjugacy T S=(1+S)T follows by the binomial identity. In particular unbounded zero intervals at one anchor would also occur at every later fixed anchor, but having none at the earliest anchor need not persist. For a=2^h a length-l zero block at anchor a is exactly a match of two length-l q-blocks separated by a; more generally, on an interval annihilated by (1+S)^a the earlier trace satisfies a reversible recurrence dividing (1+S)^(2^ceil(log₂ a))=1+S^(2^ceil(log₂ a)), hence its corresponding length-(l+a) segment is part of a dyadic periodic word.

Sieve through 35,000,000 (2,146,774 odd primes, last 34,999,969). For anchors a=0,1,2,3,4,8,16 the longest observed zero runs were 24,23,22,21,20,18,20. For a=0,…,4 the record starts at the same Pascal time 1,451,840. No complete aligned block of length 32 vanishes on any of these seven scans. This is a finite parity diagnostic only; it does not establish a bound, a cap on the integer row, or the prime conjecture.

```js

function census(limit=35000000){
 const S=new Uint8Array((limit+1)>>1),p=[];
 for(let x=3;x*x<=limit;x+=2)if(!S[x>>1])for(let k=x*x;k<=limit;k+=2*x)S[k>>1]=1;
 for(let x=3;x<=limit;x+=2)if(!S[x>>1])p.push(x);
 const q=Uint8Array.from(p,x=>(x>>1)&1);
 for(let s=1;s<q.length;s*=2)for(let j=0;j<q.length;j++)if(j&s)q[j]^=q[j^s];
 function scan(a) {
 const zeros=[];let r=0,start=0,max=-1;
 for(let j=0;j<a.length;j++){if(!a[j]){if(!r)start=j;r++;if(r>max){max=r;zeros.push([start,max]);}}else r=0;}
 return {max,start:zeros.at(-1)[0],tail:r,blocks16:Array.from({length:Math.floor(a.length/16)},(_,i)=>i*16).filter(i=>!a.subarray(i,i+16).some(x=>x)).length,blocks32:Array.from({length:Math.floor(a.length/32)},(_,i)=>i*32).filter(i=>!a.subarray(i,i+32).some(x=>x)).length};}
 let a=q.slice(),n=q.length;const rows=[];
 for(let i=0;i<=16;i++){
  if([0,1,2,3,4,8,16].includes(i))rows.push([i,scan(a.subarray(0,n))]);
  for(let j=0;j<n-1;j++)a[j]^=a[j+1];n--;
 }
 return {limit,primeCount:p.length,last:p.at(-1),rows};
}
console.log(JSON.stringify(census(),null,2));
```
