# Three outside runners: exact low-threshold covering normal forms

Named archival transfer 708, index 2990, opus 2026-07-04 S67. Source: [THM-616, actual proof and code](https://github.com/eliottcassidy2000/math/commit/754c876684b73e6c27f4dc4a1a74b2b1ad419364).

## Result

Let (U) be a nonempty finite bank of positive integers, (m\ge2), and let there be at most three outside speeds (w_i) not divisible by (m). Write (r_i=m/\gcd(m,w_i)\ge2). For any fixed base time (x), its physical lifts are (t_j=(x+j)/m), (0\le j<m). The base (mU) has the same clearance at every lift. For (0<h\le1/12), the forbidden sets (B_i=\{j:\|w_i t_j\|<h\}) cover the whole lift fiber if and only if at least one of the following holds:

* Two order-two rows forbid opposite parity classes.
* Three order-three rows forbid three distinct classes modulo three.
* One order-two row forbids one parity class, while two order-four rows forbid the two distinct residue classes modulo four in the opposite parity class.

These are exact tests on actual phases, not just the list of orders. A row may forbid nothing. For two outsiders only the first case is possible.

In particular, if there are two outsiders and the total bank is primitive, failure of the lift test at any such h forces m=2. With three outsiders, a primitive bank with m>4 can only fail through an already-covering pair of order-two rows. In fact for m>4 the third outsider then does not affect the test at any x: if the pair fails to cover, the third never fills the gap. If there is no pair of order-two rows, a primitive bank with m>4 satisfies
```
M(mU union outsiders) >= min(M(U),1/12).
```
This eliminates every m>4 three-outsider confinement case at a threshold 1/14 whenever the core has clearance strictly greater than 1/14, except the pre-existing two-row dyadic obstruction. It does not assert an unconditional bound for arbitrary undilated core sizes.

## Proof

Each forbidden row is periodic modulo its order r. Its image in the shifted r-grid is an open arc of length 2h; it meets at most ceil(r/6) of the r points. For r=2, this is at most half the fiber; for r=3, at most one third; for every r>=4, the proportion is strictly less than 1/3, since ceil(r/6)<r/3. For r>=3 the proportion is therefore strictly less than half.

Two rows can cover only when both have order two and each forbids one parity, with different parities. With three rows and no order two, the sum is less than one unless all have order three, and then coverage means three different residue classes.

If an order-two row is present, fix a parity not forbidden by that row. On this parity coset any row of order r restricts to a shifted grid of order r/gcd(r,2). If another order-two row forbids the surviving parity, the first case already holds. If not, that second row contributes nothing on the surviving coset, and one remaining row of order >2 cannot cover it. (If all three have order two, any cover contains a covering pair.) Thus with exactly one order-two row, both remaining rows must cover the surviving parity by the two-row test, applied to their restricted grids, since both restricted orders are >=2. This forces both original orders to equal four, and their single forbidden residues must be the two distinct classes on that parity. Conversely each listed case covers directly. The primitive statement uses gcd(m,w1,...,wf)=m/lcm(r1,...,rf), which must equal 1 for a primitive full bank. In the second and third cases lcm is respectively 3 and 4. The first case does not constrain the third order. For m>4 with a pair of order-two rows the third cannot have order two, and the surviving parity argument proves its irrelevance. Taking a base maximizer establishes the clearance claim.

## Exact finite diagnostic

For m=2..24, enumerate each distinct maximal forbidden mask at h=1/12 for each divisor r>=2. Such a mask is a cyclic interval of ceil(r/6) consecutive grid residues, pulled back by any unit slope modulo r. Any smaller mask is contained in one of these. All 118,547 unordered pairs with repetition and 6,672,478 triples with repetition were checked. The 799 covering triples split into 779 with a covering pair, eight all-order-three covers and 12 (2,4,4) covers. This diagnostic uses independent phase shifts, which is a superset of the physical phase tuples, not a count of actual speed families.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let pairs=0, triples=0, covers=0, types={};
for(let m=2;m<=24;m++){
  const B=[];
  for(let r=2;r<=m;r++)if(m%r===0){
    const z=new Set();
    for(let a=1;a<r;a++)if(gcd(a,r)===1)
      for(let b=0;b<r;b++){
        let mask=0;
        for(let j=0;j<m;j++)if((a*j+b)%r<Math.ceil(r/6))mask|=1<<j;
        z.add(mask);
      }
    for(let M of z)B.push({r,M});
  }
  const full=(1<<m)-1;
  for(let i=0;i<B.length;i++)for(let j=i;j<B.length;j++){
    let a=B[i],b=B[j],u=a.M|b.M;pairs++;
    if((u===full)!==(a.r===2&&b.r===2&&a.M!==b.M))throw Error("pair");
    for(let k=j;k<B.length;k++){
      let c=B[k],o=[a,b,c].map(t=>t.r).sort((x,y)=>x-y);
      triples++;
      if((u|c.M)!==full)continue;
      covers++;
      let pair=[a,b,c].some((p,l)=>[a,b,c].some((q,h)=>
        h>l&&p.r===2&&q.r===2&&(p.M|q.M)===full));
      if(!pair&&o.join()!=="2,4,4"&&o.join()!=="3,3,3")throw Error("triple");
      let key=pair?"pair":o.join();types[key]=(types[key]??0)+1;
    }
  }
}
console.log({pairs,triples,covers,types});
```

## Bridges and remaining obstruction

Cauchy's [physical AP lift count](https://github.com/eliottcassidy2000/each-problem/commit/64c5d7d597e56681461206f2e9a1aeaf9bf57b32) gives the general union bound; the exact parity-coset restriction resolves the equality cases for two and three rows, even with arbitrary gcd. Three archived mechanisms: [one shared composite fold strip](https://github.com/eliottcassidy2000/math/commit/8c4ba32ba95d9188a6a8465afd8f91b8e56bc5b9) retains compatible prime branches; [four Pell seed isometries](https://github.com/eliottcassidy2000/math/commit/8cbe801a47a75d4252a65e59696523b2e9b30c7c) retain actual independent fibers; [two-root time-class stall](https://github.com/eliottcassidy2000/math/commit/753116cc9d98c3e91f71a750f44c8306f3da4e9d) retains order-two aliasing despite precision. These are method analogies, not implications for their original global problems. For four rows new orders and joint intersections can enter; determine the minimal covering orders and phase tests rather than infer them from row counts alone.
