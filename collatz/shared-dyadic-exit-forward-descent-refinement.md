# Physical forward descent augments the joint dyadic exit bank

Companion to [joint three-rail physical dyadic exit masks](./joint-three-rail-physical-dyadic-exit-mask.md), commit 3aad24e55203b1d081cd619876ab26973f5d34af. The previous mask used strictly smaller coalescing roots from dyadic contacts. Here we also mark exact *forward* height drops, and refine the residual b=2 classes adaptively. This is finite positive-integer descent evidence, not an unrestricted Collatz proof.

For X=2^{33b+1}q with q positive odd, x_p=X−p, p=1,5,17, the marked corridor length J_p is 33b,22b,21b. After an actual exit prefix of length t the literal numerator description is

    u=(3^{J_p+t}q+H)/2^E,

where E is the final dyadic denominator exponent of the corresponding reference tail. Its actual q-cylinder is obtained by the exact address test of the companion. A sufficient and exact forward inequality is

    q·(2^{33b+E+1}−3^{J_p+t}) > p·2^E+H.

If the bracket is positive, checking this inequality at the least positive odd q representative of the cylinder certifies all larger q in that class. This forward test is independent of the alternative-contact bank. We mark if either test succeeds and prune subsequent continuations of that prefix: once a source has a smaller prior forward state or coalescing source, it cannot be a component minimum.

## Joint exact counts at denominator depth18

Use the same full all-phase alternate maps as in the companion, and additionally credit the direct high exit guard a>=5 for phase5 (same-cycle contact via phase7), so that for p=5 and17 only low initial denominator E=1,2,3 are explored. Phase1 explores only initial E=1 as before. The joint 8-bin counts on the same odd q (bits p1,p5,p17 respectively) at R=18 are:

    b=1:  0,    0,    0,    0,27929, 7696,89885,136634
    b=2:  1123, 317, 8323, 1163,15458,57683,92910,85167
    b=3:  7365,1331, 5486, 1568,52234,32538,52729,108893
    b=4:  2415,  38,12884, 2481,26964,70711,75551,71100
    b=6:  9720,4626,13507, 5848,17758,70890,76829,62966
    b=8:  4640,9942,28285, 7153,24870,63563,60019,63672
    b=12:11831,19807,37644,16781,18004,53373,50335,54369

In particular b=2 has only1123 residual odd classes out of262144: >99.57% caught. The b=1 complete union is not a new deep theorem: the seven-rail at L=3 already has forward descent immediately at its forced exit a>=2 by its height multiplier.

### Reproducing the extra guard

In the exact replay of the companion at E=18, initialize p5's high mask at index6 mod8 (P5≡13 mod16), and explore only initial E<=3 for p5. The p5 high guard is the same-cycle contact from phase7 with tail (5,a−4), as proved there.

For each physical task also precompute qi=3^{−J_p} mod2^{R+1}. In the loop over actual (H,t) at denominator level E, before the alternate contact test calculate

    r=((2^E−H)*3^{−t}) mod2^{E+1},
    q0=(r*qi) mod2^{E+1},
    D=2^{33b+E+1}−3^{J_p+t}.

If D>0 and q0 D>p2^E+H, mark exactly the same P_p cylinder as a contact would. Use BigInt for D and the inequality. No other changes to the companion replay are needed. For clarity q0 is a positive odd residue and the numerator test is monotone in q on the marked class. This algorithm generated the rows above.

## Adaptive residual pure-forward refinement for b=2

The 1123 residual q classes at R=18 are odd residues mod2^19; their least representatives begin 533,1173,1237,1685,1733,3221,3349,4117,4613,4629. Instead of recomputing large new alternate banks, split only those residual classes into the two lifts at each additional dyadic bit. Re-evaluate exact forward tails at the available precision.

An additional useful certificate appears when a valuation is not resolved: if N=Aq+H is divisible by all 2^B for a given class q mod2^B, then its next denominator exponent is at least B. Consequently the next physical state is **at most** N/2^B, and the same strict forward test using B proves descent for the entire cylinder if successful. No guess about the missing high valuation is used.

The following checker implements this exact bound. Call it for each p on each current q class; a class survives only if all three checks fail. For a surviving class at precision B, split q into q and q+2^B, then repeat at B+1.

```js
function down(q,B,p,J,b){
  let A=3n**BigInt(J+1),H=-(3n*p-1n)/2n;
  const init=1n<<BigInt(33*b+1);
  for(let t=1;t<=B;t++){
    let v=A*q+H,E=0;
    while(E<B&&(v&1n)===0n){E++;v>>=1n}
    let D=(init<<BigInt(E))-A;
    if(D>0n&&q*D>(p<<BigInt(E))+H)return true;
    if(E===B)return false; // unknown tail; no unjustified continuation
    A*=3n;H=3n*H+(1n<<BigInt(E));
  }
  return false;
}
```

Here q is the least positive odd representative, p is BigInt, J is its corridor length. Every check applies uniformly to the entire q class because the known valuations or their lower bound are shared, and the strict height test increases with q if D>0.

Actual independent replay gave:

    B (q bits) : residual odd classes
    19 : 668
    20 : 1336
    21 : 2171
    22 : 3067
    23 : 6134
    24 : 9845
    25 : 13904
    26 : 27808
    27 : 44264
    28 : 88528
    29 : 150091
    30 : 224341
    31 : 448682
    32 : 746808

At B32 there are 2^31 odd classes, so the residual fraction is approximately 0.00034776. The residual class count grows rather than empties. This is a finite improvement by more than an order of magnitude in density, not a proof that the residual set is empty. Further full contact banks or a genuinely different certificate would be needed to eliminate them.
