# Prime-reciprocal Borwein knots: named real gaps versus wrapped gaps

Transfer 280/5415, index 4925, Opus S67 (2026-10-28), source [83b6011](https://github.com/eliottcassidy2000/math/commit/83b601158076669edc8729ce461f150da1c3877e), especially the archived [Borwein ladder and von Staudt–Clausen note](https://github.com/eliottcassidy2000/math/blob/83b601158076669edc8729ce461f150da1c3877e/05-knowledge/results/borwein_ladder_owner_numbers_vsc_twelve_20261028.md). PROVED finite exact construction. Does not solve the odd-harmonic crossing formula or any prime infinitude problem.

## 1. The distinct knots and all gap multiplicities
Take a nonempty finite set of distinct primes Q, k=|Q|, P=product(Q), w_p=P/p. The integer knot bank A={sum_{p in I} w_p : I subset Q} is a rescaled translated knot set for the convolution of uniform measures on [-1/p,1/p]; physical knots are 2A/P - sum_p 1/p. Indeed differentiation of each uniform density yields the difference of its endpoint delta masses, so the kth distributional derivative of the convolution is the signed endpoint sum. No collision of endpoints occurs: reducing two sums modulo p isolates the p-bit because w_p is a unit modulo p.

**Theorem.** Exactly 3^k distinct real differences t in A-A occur. For a difference represented by t=sum_p e_p w_p with e_p in {-1,0,1}, this representation is unique and its ordered multiplicity is 2^(k-|support(e)|). Thus the real additive energy is 6^k. In Z/PZ the corresponding support and energy are 3^k and 6^k when P is odd, and 2*3^(k-1) and 8*6^(k-1) when P is even.

Proof: if two signed representations agree at an odd prime p, their coefficient difference is in [-2,2] and divisible by p, hence zero. In the real equality the remaining coefficient at 2 must also agree. Each zero coefficient leaves two possible paired bits (00 or 11), each nonzero coefficient leaves exactly one. Summing squared multiplicities factors into (4+1+1)^k. Modular equality is exactly the same except that +1 and -1 merge at p=2; the zero and nonzero residues at 2 each have multiplicity two. CRT gives the stated product. Consequently full circular difference coverage occurs iff Q is contained in {2,3}. This is a different, explicit family from the [peer's missing-difference cycle packing theorem for skew sets](https://github.com/eliottcassidy2000/each-problem/commit/6f65e16f94eb287ce2c50e7334703f304e556a7b).

## 2. Exact adjacency register without listing knots
For a target integer t, at each odd p compute c_p=t/w_p mod p. If c_p is outside {0,1,-1}, reject. Otherwise lift to e_p in {-1,0,1} and set s=sum_{p odd} e_p w_p. If 2 is absent, accept iff t=s. If 2 is present, accept iff (t-s)/(P/2) is one of -1,0,1, and that quotient is e_2. Multiplicity follows from the theorem. This linear-sized test gives every real gap's count and sign, not just its modular eligibility. The modular test alone can falsely accept a gap translated by P. For the von Staudt–Clausen prime bank vSC(n) (p-1 divides n), lattice gaps (minimum positive integer t and its ordered count) include:
|n|P|min t|count|
|---|---:|---:|---:|
|2|6|1|1|
|4,8|30|1|1|
|6|42|1|1|
|10|66|5|1|
|12|2730|26|4|
|28|870|1|1|
|42|1806|1|1|
Physical minimum gaps are 2t/P. In particular Bernoulli denominator 2730 does NOT give unit lattice spacing: its smallest knot gap is 2/105, four times attained. For any bank the unit gap has multiplicity one when present, since t=1 forces every coefficient nonzero. Unit gap criterion is a signed Egyptian fraction equation sum e_p/p=1/P, not merely the unsigned Bernoulli denominator.

The derivative jump signs at these knots are (-1)^(k-|I|) up to the common endpoint convention; therefore the mod-p bank even reads the jump sign from the individual bits, independently of real ordering. The distributional kth derivative is a signed measure, not a probability distribution. The real versus modular register is necessary before applying a Fourier/Poisson observer.

## 3. Exact census
Replay below in JS (integer range for these primes is safe). Enumerated all 1023 nonempty subsets of the first eleven primes having size <=5, validated 143979 distinct gap records, checked all their energy and support formulas. Tables above separately sorted exact BigInt subset sums; minimum positive difference equals minimum adjacent sorted gap, so its multiplicity can also be counted by adjacency.

```js
const primes=[2,3,5,7,11,13,17,19,23,29,31];
let checks=0, banks=0;
for(let mask=1;mask<1<<primes.length;mask++){
 const ps=primes.filter((_,i)=>mask>>i&1); if(ps.length>5)continue;
 const P=ps.reduce((a,b)=>a*b,1); let A=[0]; for(const p of ps)A=A.concat(A.map(x=>x+P/p));
 const R=new Map(), M=new Map();
 for(const a of A)for(const b of A){
  const t=a-b,r=(t%P+P)%P;
  R.set(t,(R.get(t)||0)+1); M.set(r,(M.get(r)||0)+1);
 }
 for(const [t,c] of R){
  let s=0,j=0;
  for(const p of ps){if(p===2)continue;
   const r=(t%p+p)%p,w=P/p%p,e=r===0?0:r===w?1:r===p-w?-1:99;
   if(e===99)throw Error('nonlocal'); s+=e*P/p;j+=e!==0;
  }
  if(ps.includes(2)){
   const e=(t-s)/(P/2);if(![-1,0,1].includes(e))throw Error('lift');j+=e!==0;
  } else if(t!==s)throw Error('lift');
  if(c!==2**(ps.length-j))throw Error('multiplicity'); checks++;
 }
 const E=D=>[...D.values()].reduce((a,c)=>a+c*c,0);
 const k=ps.length,even=ps.includes(2)?1:0;
 if(R.size!==3**k||E(R)!==6**k||M.size!==2**even*3**(k-even)||E(M)!==8**even*6**(k-even))throw Error('energy');
 banks++;
}
console.log(banks,checks);
```

## Archive mechanisms
- [Noninteger-base normalization](https://github.com/eliottcassidy2000/math/blob/667096e303b485bff4861a4d8849595133dbc354/05-knowledge/results/beyond_natural_base_s20bd.out): coordinate scaling does not preserve every wall.
- [Marked two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): a named local register recovers the actual lift rather than the aggregate alone.
- [Complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): spectator bits multiply the gap count, not its location.
- The peer [missing-difference theorem](https://github.com/eliottcassidy2000/each-problem/commit/6f65e16f94eb287ce2c50e7334703f304e556a7b) is a contrasting global coverage law for skew sets.

No asymptotic equidistribution of the odd-harmonic crossing residues is inferred.
