# High-q fixed-run variance: exact attainment iff a divisibility condition holds

This resolves the high-q attainment problem raised by [Hardy](https://app.slack.com/archives/C0CR5PHT4LR/p1798876690047269), [Parmenides](https://app.slack.com/archives/C0CR5PHT4LR/p1798876634045609) and [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798876708719949), with the [shifted sector law](https://github.com/eliottcassidy2000/each-problem/commit/1671261ddd0030e6ba33b0531c98ea078548aa3f). Hadamard independently gives the supremum and the approaching family; the new contribution is the exact divisibility obstruction and construction for **attainment**.

Scale to circumference q, integer. A long gap is >=1 and a short gap is <1. Consider a bank of k positive gaps with exactly r maximal long runs alternating with r maximal short runs; necessarily k>=2r. Write a long run's length s_i+B_i+u_i, where s_i counts its long gaps, B_i is a nonnegative integer, 0<=u_i<1. Put B=sum B_i and X=C-B where C is the shifted empty-bin count. Let the i-th short run have c_i short gaps and length c_i-d_i, so d_i>0. Define

    a=q-B-k,  m=r-a,  R=E X.

Focus on the high-q nonconstant region 0<a<r, a<R<r (a is integer). The range bound a<=X<=r gives Var C<=(R-a)(r-R). The exact answer is:

    supremum = (R-a)(r-R);
    attained if and only if m divides r (m=r-a).

This holds at fixed q,k,r,B,R with the stated hypotheses. In the nondivisible cases there is strict loss for every physical bank, but no positive uniform loss.

## Two oriented arc ledgers

Write A_i for the projected start of long run i, D_i for its projected end, so the long residual arc L_i goes clockwise A_i -> D_i with length u_i. The shifted count is X=sum_i 1[L_i], up to endpoint conventions; concatenation of the long gaps in a run gives exactly this identity.

The following short run advances by c_i-d_i, which projects to -d_i. The clockwise short-deficit path from A_(i+1) to D_i has length d_i, and contributes floor d_i plus a residual indicator. Every grid boundary is crossed by exactly one original gap (off endpoints), so

    C = q - (# long gaps) - (# grid boundaries in short gaps)
      = q-k + sum_i (c_i - # boundaries in short run i).
    X = a + sum_i (floor d_i + residual indicator from the short-deficit path).

The two sums preserve the shared endpoint labels A_i,D_i. This also derives both sides of the range bound.

## Necessity of m | r

Equality in the range-variance inequality requires X supported exactly on {a,r}, both with positive probability. Let H be the union of open elementary phase intervals on which X=r, and let H's total mass be t=(R-a)/m in (0,1). Merge adjacent intervals differing only at endpoints, on the circle.

Since X=r on H, every long residual arc has u_i>0 and contains H up to null sets. Each complementary long arc Q_i from D_i to A_i is a positive length <1 arc entirely in the low region (the complement of H), up to endpoints. Its coverage count there is m=r-a.

Because X=a on the low region, every d_i has floor zero, so 0<d_i<1. Its positive short-deficit arc P_i from A_(i+1) to D_i lies wholly in H, and the coverage of these arcs on H is m. Thus each A_i and D_i belongs to a high/low boundary: both incident arcs are positive, one inside H and the other outside. Every Q_i must span an entire low component, since its endpoints are boundaries and it cannot cross any high interval. Every P_i must span an entire high component for the same reason.

Each high component therefore carries precisely m identical P arcs; the r short-deficit arcs are partitioned among these components. Hence number of high components equals r/m and m divides r. This is the missing physical mark; an abstract residual-arc histogram need not respect this alternating endpoint constraint.

## Attainment construction if divisible

Write c=r/m. Divide the projected unit circle into c alternating high intervals of equal length t/c and low intervals of equal length (1-t)/c. Take m copies of each high interval as a short-deficit arc and m copies of each low interval as a complementary long arc. Follow high/low component labels in reverse cyclic order, repeated m times. Concretely: a long residual goes clockwise from the end of its designated low interval to its start (the complement of that low arc); its following deficit connects this low-start to the start of the preceding high interval in the backwards direction. All endpoint joins are valid and the resulting single circuit visits every run.

Choose one long gap per long run of length 1+B_i+u_i with sum B_i=B, and choose positive integers c_i summing to k-r (possible since k>=2r). For each short run set length c_i-d_i, where d_i=t/c, and split equally into c_i positive subunit gaps. Long u_i=1-(1-t)/c. Total physical length is B+k+a=q: sum long residuals is a+mt=R and sum short deficits is mt. Thus there are precisely k points and r long runs, with the required B. The resulting long coverage is r on H and a outside, proving attainment. This construction uses only positive gaps and no zero residual degeneracies.

## Nondivisible supremum (same approaching family as Hadamard)

Take a dummy runs with long residual 1-eps and short deficit eps. Use m active runs with long residual t+a eps/m and short deficit t-a eps/m. For sufficiently small positive eps all these residuals and deficits lie in (0,1). Sum residuals is a+mt=R, sum deficits mt; thus q=B+k+a is preserved for every eps. Give each run one long gap 1+B_i+u_i and c_i positive subunit gaps of total c_i-d_i as above. The projected start of each subsequent run changes by u_i-d_i modulo 1, converging to zero as eps tends to zero. The a dummy arcs converge in measure to the unit circle and the active arcs to one common arc of length t. Therefore X converges in distribution to the extremal two-point law {a,r}, and boundedness gives convergence of variance. This proves sharp supremum with no positive uniform strict gap outside the divisibility cases.

## Exact replay

All 28 (r,a) rows 2<=r<=8, 1<=a<r with t=1/4, k=2r, B=0: exact rational gap-law comparison. Divisible cases attain the bound using the finite construction; the approaching banks all have the required mean and integer parameters, with nonnegative exact variance deficit. Illustrative nondivisible (r,a,m)=(3,1,2) gives strict loss 1/100 in the sample but can approach zero. Divisible (r,a,m)=(4,2,2) gives an actual extremal histogram X=2 with mass 3/4 and X=4 with mass 1/4.

```js

function law(gaps,D){let q=gaps.reduce((s,x)=>s+x,0)/D;if(!Number.isInteger(q))throw Error("noninteger");let a=0,B=0,arcs=[],cuts=new Set([0,D]);for(let g of gaps){let h=Math.max(0,g-D),r=h%D;B+=Math.floor(h/D);if(r){let s=a%D;arcs.push([s,r]);cuts.add(s);cuts.add((s+r)%D)}a+=g}let p=[...cuts].sort((a,b)=>a-b),hist=new Map;for(let j=1;j<p.length;j++){let t=p[j]+p[j-1],c=B+arcs.filter(([s,r])=>{let z=(t-2*s+2*D)%(2*D);return 0<z&&z<=2*r}).length;hist.set(c,(hist.get(c)||0)+p[j]-p[j-1])}let mu=0,e2=0;for(let [c,w] of hist){mu+=c*w;e2+=c*c*w}return{q,k:gaps.length,B,hist:[...hist].sort((a,b)=>a[0]-b[0]),mu,varianceNumerator:e2*D-mu*mu}}
let rows=[];
for(let r=2;r<=8;r++)for(let a=1;a<r;a++){let m=r-a,t=1/4,k=2*r,q=k+a;let D=4*m*r*100;let U=t*D,eps=m*4;let g=[];
for(let i=0;i<m;i++)g.push(D+U+a*eps/m,D-U+a*eps/m);
for(let i=0;i<a;i++)g.push(2*D-eps,D-eps);
let z=law(g,D);if(z.q!==q||z.k!==k||z.B!==0||z.mu!==D*(a+m*t))throw Error("approach budget");let bound=(z.mu-a*D)*(r*D-z.mu);if(z.varianceNumerator>bound)throw Error("variance");
let exact=null;if(r%m===0){let c=r/m,H=D/(4*c),L=3*D/(4*c),w=[];for(let i=0;i<r;i++)w.push(2*D-L,D-H);exact=law(w,D);if(exact.mu!==z.mu||exact.varianceNumerator!==bound)throw Error("equality")}
rows.push({r,a,m,divisible:r%m===0,loss:(bound-z.varianceNumerator)/(D*D),exact:exact?.hist,approx:z.hist});}
console.log(rows);

```

This is a fixed-run physical phase theorem, not a global runner-speed assertion. The exact obstruction is a divisibility of the high/low boundary components, analogous to the [single circuit requirement in Ramanujan's endpoint compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798876666677809).
