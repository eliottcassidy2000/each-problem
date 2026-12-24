# Quarter-trace tower: forced odd affine cycles in two local places

**Result (proved).** On rung r≥1, the affine operators read from the two quadratic period-three traces induce a well-defined parity-guarded map on the odd 2-adic units. Its reduction modulo 3^r is a translation. It admits at least 2(2^(3^r)+1)/(3·3^r) distinct rational cycles of *exact odd length* 3^r, all points integral at 2 and 3. This is the opposite of the source quadratic map's odd-period exclusion at 3. The construction therefore proves a precise obstruction to identifying the two dynamical systems from their trace transport. No new claim about ordinary positive Collatz.

## Sources and bridge

- [Quarter traces, two Collatz slopes and 9/4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/quarter_traces_matrix_tiling_transport_20261209/README.md).
- [Radix-four six-edge gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/radix4_six_edge_gluing_20261209/README.md): preserve named carry, not only digitwise degrees.
- [Prior fixed-slope endpoint saturation](https://github.com/eliottcassidy2000/each-problem/commit/f113a95e98bacb3a5489d4517b6961acdd859c0a) is a separate finite modular mechanism (see rotation ledger for exact reference).
- Compare [moving-seam collision ledger](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d): same parent with different named seams. Here neither the ternary residue nor the common count alone determines the chosen physical binary branch.

## Proof

Put N=3^r and A_±=2±N. The old trace labels are s=-1/2±N/4. Their operator M_s acts by x↦-2sx-s-1/4. In the centered coordinate y=2x+1 the two maps are exactly
[
 T_ε(y)=(A_ε y+1)/2,quad ε∈\{-1,1\}.
]
For any odd y in Z_2, the two odd A differ by 2 modulo 4. Exactly one T_ε(y) is odd. This gives a deterministic map on Z_2^×; at r=0 it recovers the original Collatz shortcut on x∈Z_2. For r≥1, both branches satisfy T_ε(y)≡ y+1/2 mod N on Z_3. A periodic orbit all of whose points are 3-integral must have length divisible by N.

For a named binary branch word ε_0,…,ε_{n-1}, define P=∏ A_ε and C by the recurrence P_0=1,C_0=0, P_{i+1}=A_εi P_i, C_{i+1}=A_εi C_i+2^i. The full affine product is (P y+C)/2^n. Since P is odd, 2^n−P is odd and nonzero; C is odd for n≥1. Its unique rational fixed point y=C/(2^n−P) is an odd 2-adic unit. Apply the same argument to every cyclic rotation: the intermediate rational states are exactly the unique fixed points of the rotated words, as one sees by intertwining the compositions. Thus all intermediate states are odd 2-adic units and the word is physically selected by the parity guards. Different words at the same n cannot have the same marked initial state, since selection is deterministic at every step.

Now let n=N. Modulo 3^(r+1),
[
 P/2^N≡1+(N/2)\sum_i ε_i.
]
Hence if Σ ε_i is nonzero mod 3, then v_3(2^N−P)=r. Reduction of the entire composition modulo N gives y↦y+N/2=y, and directly C≡N2^(N−1)=0 mod N. The fixed point is therefore 3-integral, as are intermediate states. Its period divides N and must be a multiple of N, so is exactly N.

How many words? Write k for the number of plus branches. Because N is a multiple of 3, Σ ε_i=2k−N vanishes mod 3 iff k≡0 mod 3. The roots-of-unity filter gives (2^N−2)/3 bad words: (1+ω)^N=(1+ω²)^N=−1 because N is an odd multiple of 3. Good words number 2(2^N+1)/3. Every orbit has N distinct marked states and all rotations good. Divide by N. This counts exactly the cycles arising from the nonzero-imbalance words, not all possible cycles with higher cancellation.

At r=1 the two cycles in y-coordinate are (1,3,−1) and (−1/11,3/11,13/11); the second has no integer state. At r=2 there are 38 such cycles of period 9. At r=3 there are 3,314,018 such cycles of period 27. The latter count is combinatorial, not a search over 134 million words.

## Exact replay and boundary

For r=1,2 exhaust all 8 and 512 words respectively: 6 and 342 eligible, all pass. At r=3 a deterministic sample of 4,000 masks from (123456791*w+49213) mod 2^27 gives 2,685 eligible, all pass. Replay using arbitrary-precision integers:
```js
for(let r=1;r<=3;r++){
 let N=3**r, n=BigInt(N), count=0;
 for(let w=0;w<(r<=2?2**N:4000);w++){
  let mask=r<=2?w:Number((BigInt(w)*123456791n+49213n)%(1n<<n));
  let P=1n,C=0n,s=0;
  for(let i=0;i<N;i++){let e=(mask>>i&1)?1:-1;s+=e;
   let a=2n+BigInt(e)*n; C=a*C+(1n<<BigInt(i));P*=a;}
  if(s%3===0)continue;
  let D=(1n<<n)-P;
  if(D%n||D%(3n*n)===0n||C%n)throw Error("valuation");
  let v=C;
  for(let i=0;i<N;i++){
   if(v%2n===0n)throw Error("not odd");
   let a=2n+BigInt((mask>>i&1)?1:-1)*n;let b=a*v+D;
   if(b%2n)throw Error("carry");v=b/2n;
  }
  if(v!==C)throw Error("return");count++;
 }
 console.log(r,count);
}
```

The quadratic source f_{c_r} has no odd-period Q_3 point once r≥1, since it reduces to x²−1 modulo 3. Our affine tower has an abundance of odd rational cycles integral at both 2 and 3. A conjugacy preserving these local places cannot exist. The center and quarter traces do not carry enough information to identify the maps, just as two endpoint marginals do not recover a full gluing. Higher-cancellation words and integer, sign-restricted cycles remain distinct questions.
