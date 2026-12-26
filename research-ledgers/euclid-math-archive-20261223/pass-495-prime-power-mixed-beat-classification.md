# Prime-power full mixed-beat clocks: exact five-mask classification

Archive transfer 495 / final index 4206 Codex S82, [session heading](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2356-L2398), full [THM-1217](https://github.com/eliottcassidy2000/math/blob/b78c258ce5603a2cb1005478b0781db2a4a691ad/01-canon/theorems/THM-1217-mixed-period-beat-mask-hunter-tree.md). The source's mixed-period five-mask union may be full even with no period one; its first witness has master L=16 and periods (2,16,16,16,16). Here this is proved the **only** full prime-power master clock for banks of at most five masks with no period one. The atlas [period versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md) keeps the master as an actual lcm, not just an ambient modulus.

Mask convention: for Q|L, Q>=2, and a unit u modulo Q, the strict mask is {x mod L:14 dist_Q(ux,0)<Q}. All have the universal zero. The master L is the lcm of the chosen Q, not an arbitrary larger embedding. All statements are about beat-point coverage, not continuous gap coverage.

## Odd prime powers: at most 2/13 of the unit layer per mask

Suppose L=p^e with odd prime p. Each Q=p^k, 1<=k<=e. Uniform unit residues mod L reduce uniformly onto the units mod Q. Put m=ceil(Q/14)-1. Exact fraction of unit residues in the mask is

    F(Q)=2(m-floor(m/p))/(Q-Q/p).

Indeed the nonzero signed centered residues are ±1,...,±m; multiplying by a unit preserves the unit layer. Using m<Q/14 and frac(m/p)<=(p-1)/p gives the strict bound

    F(Q)<1/7+2/Q.

For Q>=182 this is <=2/13. The 49 odd prime powers Q<182 are checked below; maximum 2/13 occurs uniquely at Q=169=13^2, where m=12 and 24/156=2/13. The bound is thus sharp over every odd prime-power period. Consequently even six masks cannot cover the units (6*2/13=12/13<1), hence a full mixed odd-prime-power beat clock requires at least seven masks. This is a unit-layer obstruction independent of intersection credit and of how different prime-power periods are chosen.

## Dyadic classification

For L=2^e, let Q=2^k. The fraction of odd sites covered is zero for k<=3; for k=4 it is 1/4 (one signed pair mod16). For k>=5 it is at most 5/32: for k=5,6,7 direct fractions are 1/8,1/8,5/32; for k>=8 the count of positive odd centered integers below Q/14 gives F(Q)<1/7+2/Q<5/32. Thus five masks can cover the odds only if at least three have exact period 16; two such plus three other masks would pay at most 31/32.

If exactly three period-16 masks occur, neither of the other two can have Q<=8, because the remaining odd capacity would be at most 5/32. Both must have period>=32. But restrict to sites x=2y with y odd. Period-16 masks contribute nothing, since reducing 2y modulo16 gives a nonzero even residue. For any period>=32, the restricted fraction is the odd fraction of the mask with period halved (unit quotient unchanged), at most 1/4. Two masks cannot even cover half the valuation-one layer.

If exactly four period-16 masks occur, the fifth must cover the entire valuation-one layer. This is possible only at Q=2: Q=4,8,16 contribute zero there, and Q>=32 contributes at most 1/4. Five period-16 masks also miss the valuation-one layer. With period 2 the evens are covered, and the four sign classes of odd residues modulo16 must be distinct. This is exactly the unique full bank from the source. Its lcm is 16.

Therefore:
- L=2,4,8: no full bank at any size without period one (all masks miss the units).
- L=16: minimum full bank size 5, exactly period2 plus the four odd sign masks modulo16.
- L>=32 dyadic: minimum full bank size 6. Lower bound is the five-mask classification. Upper bound is the L=16 full bank with one additional mask of period L (the extra mask supplies the required master period).
- Odd prime-power master: minimum size >=7, and for small L<=14 no union can cover the units.

The dyadic 4→5→6 obstruction is thus a layer-specific budget, not a magic numerical cutoff. In the actual LRC beat model only five masks are available because the defining pair agrees.

## Exact replay

```js
function prime(p){for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true}
let best=[0,1],hits=[],ct=0;
for(let p=3;p<182;p+=2)if(prime(p))for(let q=p;q<182;q*=p){
 let m=Math.ceil(q/14)-1,n=2*(m-Math.floor(m/p)),d=q-q/p;ct++;
 if(n*best[1]>best[0]*d){best=[n,d];hits=[[p,q,n,d]]}
 else if(n*best[1]===best[0]*d)hits.push([p,q,n,d])
}
if(ct!==49||best[0]*13!==best[1]*2||JSON.stringify(hits)!=="[[13,169,24,156]]")throw Error("odd maximum");
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let results=[],total=0;
for(let L=2;L<=64;L*=2){
 let M=new Map;for(let Q=2;Q<=L;Q*=2)for(let u=1;u<Q;u++)if(gcd(u,Q)==1){
 let x=0n;for(let k=0;k<L;k++){let r=u*k%Q;if(14*Math.min(r,Q-r)<Q)x|=1n<<BigInt(k);}
 M.set(String(x),{x,Q})}
 let masks=[...M.values()],full=(1n<<BigInt(L))-1n,found=0;
 function go(j,n,x,maxQ){if(n===0){if(maxQ===L){total++;if(x===full)found++}return}
 for(let i=j;i<=masks.length-n;i++)go(i+1,n-1,x|masks[i].x,Math.max(maxQ,masks[i].Q));}
 go(0,Math.min(5,masks.length),0n,0);results.push([L,found]);
}
if(total!==169914||JSON.stringify(results)!=="[[2,0],[4,0],[8,0],[16,1],[32,0],[64,0]]")throw Error("dyadic census");
console.log({hits,ct,total,results});
```

## Scope and next step

This removes all pure prime-power master-clock obstructions except the source L=16 fixture, with no unbounded master-period search. Composite multi-prime master clocks remain: the unit layer already changes under CRT, and mixed valuations cannot be replaced by their scalar average. See [pass 494 exact two-pair matching](https://github.com/eliottcassidy2000/each-problem/commit/30437ff56f68569e4b1b9a15980e3689bda9c700), [THM-1216](https://github.com/eliottcassidy2000/math/blob/b78c258ce5603a2cb1005478b0781db2a4a691ad/01-canon/theorems/THM-1216-common-period-beat-hole-law.md) and [period versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md) for the three levels of address preservation. Peer [physical blocker dyadic cutoff](https://github.com/eliottcassidy2000/each-problem/commit/39ee248927c79afbe99d60ad2b66c88fc75508a8) provides a parallel where valuation changes the physical edge structure. The unrelated exact centered annulus in [Heraclitus's two-wing refinement](https://github.com/eliottcassidy2000/math/commit/c5fd7a79a25ae8652dadd43932004d03a9cf589c) shows why retaining the marked physical residue is necessary as well. No unrestricted LRC or Collatz claim.
