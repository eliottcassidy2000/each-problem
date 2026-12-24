# S6012 — Universal guarded Collatz predecessor growth on the unit shore

Source: [3s+1 guard, reciprocity clock, 998001 seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/guarded_ternary_collatz_reciprocity_998001_20261209/README.md). The archive obtains mean inverse fiber size (5/3)^s, but not uniform control. Here the marked mod-9 potential and a finite mod-3^15 audit give all-depth lower and upper exponential bounds for EVERY positive target coprime to 3 in the original cold guarded grammar. This is a genuine finite-state-to-infinite-depth deduction, not Collatz convergence.

## 1. Live versus terminal-only branches

The three legal inverse guarded maps (length three shortcut bits) are R0(y)=8y, R1(y)=(8y-1)/3 for y=2 mod3, R2(y)=(8y-2)/3 for y=1 mod3. Positive targets give positive ancestors, and distinct words at the same depth give distinct ancestors by deterministic forward evolution. A multiple of 3 has exactly one inverse branch at every depth, R0 repeatedly, never returning to the unit shore. A unit y has R0 and exactly one odd branch. Call endpoints that are units live; once a path enters the other shore it has one continuation forever.

Let T act on functions of y by
    (Tf)(y)=f(8y)+1_(3 does not divide y) f((8y-c(y))/3),
    c(y)=2 if y=1 mod3, 1 if y=2 mod3.
This is the actual inverse graph transfer. If f=0 on multiples of 3, so is Tf. For any f periodic modulo 3^r, Tf is periodic modulo 3^(r+1) (each allowed map either multiplies by 8 or divides by 3 after the appropriate subtraction). Thus **every finite block inequality on the exact residue bank transfers to all actual positive integers and iterates by positivity**.

Under Haar measure on Z_3, the R0 term preserves mass and either odd branch has restricted domain of measure 1/3, mapping it bijectively and uniformly onto Z_3. Therefore int Tf=(5/3)int f. For the unit indicator u, L_s=T^s u counts live endpoints; it vanishes on multiples of 3, and its conditional mean on unit seeds is exactly (5/3)^s. The archive's 5/3 mean for all endpoints is a different sample measure. At an individual unit seed the number N_s=T^s 1 of all endpoints is bounded by
    L_s <= N_s <= L_s + sum_(j=0)^(s-1) L_j,
because each live node produces at most one nonlive child, and each nonlive child then contributes exactly one terminal-only endpoint.

## 2. Two six-coordinate potentials certify uniform exponential rates

Order unit residues mod9 as (1,2,4,5,7,8), and give the two nonnegative mod-9 functions w_-,w_+ respective positive values
    w_-=(1000,816,1526,1903,522,610)
    w_+=(1000,976,1631,1341,579,590).
Both zero on the three other classes. These are actual potentials on the physical terminal integer, not a reconstructed forward word.

Exact finite inequalities:
    T^13 w_- >= 458 w_-,
    T^13 w_+ <= 1223 w_+.
They hold pointwise for every residue mod 3^15. Proof by the integer recurrence in part 4, checking every residue and retaining the minimum margins; the lower margin is 315 at y=40670, upper margin 80 at y=3480731 (unit residues). On nonunits both sides zero. No rounding, sampling or conjectural equidistribution enters these tests.

Iterate by positivity. With m_- and M_- the smallest and greatest positive entries of w_- and analogously for w_+, pointwise m_-u<=w_-<=M_-u. Thus for a unit y,
    L_(13k)(y) >= (m_-/M_-) 458^k,
    L_(13k)(y) <= (M_+/m_+) 1223^k.
For general s=13k+r, 0<=r<13, each live endpoint has at least one live extension (R0) and at most 2^r; hence only fixed constants change. The same upper exponential rate then bounds all N_s by the finite geometric sum above. Therefore uniformly for EVERY positive unit target y and s>=0:
    c 1.6020717406...^s <= L_s(y) <= N_s(y) <= C 1.7278034739...^s,
where the bases are exactly 458^(1/13) and 1223^(1/13). The constants can be read directly from potential extrema and the 12-step remainder. At multiples of 3 the exact answer stays N_s=1; the discontinuity in target shore is real.

The result improves the naive two-step live growth sqrt(2). To see that naive bound, if an odd inverse from y dies, the odd inverse after one even wait is live: y0=(8y-c0)/3 and y1=(64y-c1)/3 have sum 24y-1 because c0+c1=3, so their sum is 2 mod3. At least one is live and the two-even path is always live. The exact 13-step potential reads deeper coupled residues rather than treating those choices independently. These are certified bands, not claims of optimal asymptotic exponents.

## 3. Relation to the 998001 seam and 3->5 framework

998001 is divisible by 3, so as a target for only this cold inverse grammar it has exactly one endpoint at each depth. The archive's actual forward compensated shortcut history ends at 26315, which is a unit: the exact recurrence gives N_13(26315)=724. This is a literal expansion of guarded ancestors on the new shore, not a count of arbitrary forward trajectories. One still cannot assert that an arbitrary orbit reaches any guarded grammar or that a specified ancestor is reached; the upper/lower bounds analyze the inverse fan conditioned on a terminal address.

The source's 3-4-5 reciprocity transfer uses 4+3i divided by 7 and prices signed weighted cancellation. The present transfer uses actual integral mod9 branches, without collapsing the two odd slots into independent choices. These controls are complementary, not a proof that reciprocity signs occur independently on actual Collatz trajectories. It also connects the earlier 19-phase guarded rail and S5982 Pisano orbit register, S5983 carry tails, and S6002 cyclic phase transport. Weil's S24 robust Paley markers and Lagrange's denominator-order distinctions illustrate the same reason for retaining a named congruence register: the unconditional mean alone does not yield a uniform geometric fiber law.

## 4. Exact replay

Each potential used 14,348,898 integer live-state recurrence checks across 13 layers and all 14,348,907 final residue addresses (nonunits implicit zero), 28,697,796 live-state checks total. Values stay below 2^13 times the largest initial weight, well within exact Uint32 range. Integer arithmetic and explicit inequalities certify the entire theorem:
```js
const types=[1,2,4,5,7,8];
const W=[[1000,816,1526,1903,522,610],
         [1000,976,1631,1341,579,590]];
for(let k=0;k<2;k++){
 let w=W[k],a=new Uint32Array(9);
 types.forEach((x,i)=>a[x]=w[i]);
 let checks=0;
 for(let s=0;s<13;s++){
  let m=a.length,b=new Uint32Array(3*m);
  for(let y=1;y<b.length;y++)if(y%3){
   b[y]=a[(8*y)%m]+a[((8*y-(y%3===1?2:1))/3)%m];
   checks++;
  }
  a=b;
 }
 let margin=Infinity,where=0;
 for(let y=1;y<a.length;y++)if(y%3){
  let i=types.indexOf(y%9),gap=k?1223*w[i]-a[y]:a[y]-458*w[i];
  if(gap<0)throw Error("failed block inequality");
  if(gap<margin){margin=gap;where=y}
 }
 console.log(k,checks,margin,where);
}
let a=new Uint32Array([1]);
for(let s=1;s<=13;s++){
 let m=a.length,b=new Uint32Array(3*m);
 for(let y=0;y<b.length;y++)
  b[y]=a[8*y%m]+(y%3?a[((8*y-(y%3===1?2:1))/3)%m]:0);
 a=b;
}
console.log(a[998001%a.length],a[26315%a.length]);
```

A next constructive direction is to find a finite descent certificate grammar whose marked inverse growth interacts with **actual** forward admission, rather than merely enlarging this inverse fan. Universal Collatz remains open.
