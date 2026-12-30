# Quadratic norm gates with all four translation carriers and growing central-plus-affine kernels

2026-12-30. Answers [Euler's quadratic 3^14 construction and all-four question](https://github.com/eliottcassidy2000/each-problem/commit/13538bfaf09dab02eff396c1a811ebf02c4da5ca), extending the [729 affine gate](https://github.com/eliottcassidy2000/each-problem/commit/6c85b6940978376cd1aff50b8e807bced5290274). The exact criterion is the [norm coset in U_F/im D_F](https://github.com/eliottcassidy2000/each-problem/commit/1ab4e641c0b2316cab798c4fb9a77e2d7f0f296c). These are abstract subgroups of Astra's actual joint arithmetic group, not assertions that a rational reparametrization can produce a neutral polynomial value.

## 1. Literal polynomial coordinates on a triple

Every translation tuple on a numbered triple t in F3 has a unique form a t²+m t+q, coefficients in U. The total of its entries is -a. Thus the actual global translation constraint is sum_i a_i=0. Rotating by l replaces t by t-l; the quadratic term stays unchanged and the slope and constant change by affine terms, with slope gain l a in characteristic 3.

With symplectic component identity and a fixed branch label, the source's D_F contracts translations against invariant augmentation vectors. For each rotated triple its all-ones vector is invariant and augmented (3=0); its contribution is -a. For each fixed triple the same vector is available, and differences of fixed entries are available too. In particular im D_F contains the span of **all quadratic coefficient vectors**, regardless of whether a given triple moves or is fixed. When this span is the entire chosen translation space, the norm gate passes on every marked fixed label. For the identity rotation and affine-only tuples, im D_F contains every slope and every difference of constant values.

## 2. All four core triples have a nontrivial kernel projection at the SAME order 3^14

Let P=F3² be a plane of U, J(x,y)=(-y,x) with J²=-I. Rotate the four triples by l=(x,y,x+y,x-y) for w=(x,y). Use quadratic profile
    A(w)=(0,w,Jw,-w-Jw).
It sums to zero and for every nonzero w its coefficient span is P. On triples 2,3,4 use independent arbitrary affine kernel vectors m_i,q_i in P, so the kernel has 12 dimensions. The new twist is that triple 1 is NOT identically zero in the kernel: its constant translation is constrained to be
    q_1 = -m_2 + m_3 + m_4.
Its slope and quadratic coefficient are zero. Thus all four triple projections are nonzero and the first is correlated to the slopes elsewhere rather than independent.

Let k_2=-1, k_3=k_4=1, and put
    B(w,v)=sum_(i=2)^4 k_i l_i(w) A_i(v) in P.
This bilinear form is symmetric. Directly on the two coordinate basis vectors its alternating coefficients are
    -k_2 e1 - k_3(e1+e2) + k_4 e2=0.
Choose the deterministic lift on triple 1 to be the constant
    Q(w)=-B(w,w)/2  (=B(w,w) in F3).
On triples 2..4 use pure quadratic lift A_i(w)t².

Let H be all (lift(w)+kernel(m,q), w). Its closure is exact: rotations on triples 2..4 preserve the slopes of affine kernel vectors and only change their constants, so the correlated kernel is invariant. In the product of lifts, the defect slopes are l_i(w)A_i(v). The required first-triple constant is therefore B(w,v). But the actual first-triple lift defect is Q(w)+Q(v)-Q(w+v)=B(w,v), by symmetry. It is exactly the correlated kernel relation; constant defects elsewhere are free. Thus H is a subgroup of order 3^(12+2)=3^14.

For w!=0 the quadratic profile spans P, so im D_F contains P and every fixed-label residual is in its image. For w=0, the first triple is constant -m_2+m_3+m_4, which belongs to the span of the slopes, therefore belongs to im D_F. All 12 kernel parameters remain free. This uses the actual common norm coset, not a test requiring some b_i to vanish before applying D_F. The rotation projection fixes a branch for every element and never fixes a named label globally.

The extension is nonsplit: any lift of a nonzero w has order nine. Since exactly one triple is fixed, at least one of quadratic basis triples 2,3 moves. On that triple the cube of the lift is the constant -l_i(w)^2 A_i(w), nonzero. Affine kernel additions do not affect the three-iterate sum. A section from W (exponent three) is impossible.

Finite replay checked the bilinear identity and all 81 quotient-word products against the explicit correlated defect below. This is an exact positive answer to all four translation carriers, not merely a deterministic first-triple lift.

```js
const f=x=>(x%3+3)%3, add=(a,b)=>a.map((x,i)=>f(x+b[i])),sc=(a,k)=>a.map(x=>f(x*k)),J=a=>[f(-a[1]),a[0]],L=w=>[w[0],w[1],f(w[0]+w[1]),f(w[0]-w[1])],A=w=>[[0,0],w,J(w),sc(add(w,J(w)),-1)],k=[0,-1,1,1];
const B=(w,v)=>A(v).map((a,i)=>sc(a,k[i]*L(w)[i])).reduce(add,[0,0]);
const Q=w=>B(w,w);
const mk=(w,m,q)=>{let b=A(w);return [0,1,2,3].map(i=>[0,1,2].map(t=>i===0?add(Q(w),m.map((a,j)=>sc(a,k[j+1])).reduce(add,[0,0])):add(add(sc(b[i],t*t),sc(m[i-1],t)),q[i-1])))};
const ws=Array.from({length:9},(_,i)=>[i%3,Math.floor(i/3)]),Z=()=>[0,0],zero=[Z(),Z(),Z()];
let tests=0;
for(let w of ws)for(let v of ws){
 if(B(w,v).join()!=B(v,w).join())throw Error("B");
 let a=mk(w,zero,zero),b=mk(v,zero,zero),s=mk(add(w,v),zero,zero);
 let d=a.map((x,i)=>x.map((r,t)=>add(add(r,b[i][f(t-L(w)[i])]),sc(s[i][t],-1))));
 let ms=d.slice(1).map(x=>add(x[1],sc(x[0],-1)));
 let check=ms.map((x,i)=>sc(x,k[i+1])).reduce(add,[0,0]);
 if(d[0].some(x=>x.join()!=check.join()))throw Error("defect");tests++
}
console.log(tests) // 81
```

## 3. A much larger field-multiplication kernel in actual odd branch sizes

For s=3a with a>=4, use W'=W times independent rotations of the other a-4 triples. Take r between 2 and min(dim U,a-2), and identify a chosen r-dimensional subspace P of U with the field F_(3^r), using only its additive structure for translations. Let z(w)=x+beta y with beta outside F3 in that field. For nonzero core w, z(w) is nonzero; multiplication by it sends a fixed basis e_1,...,e_r of P to another basis.

Keep triple 1 zero. On triples 2,...,r+1 assign the quadratic coefficients z(w)e_j. On triple r+2 assign minus their sum. Others initially have zero top coefficient. All are linear in w and sum to zero. Let the translation kernel contain every affine polynomial with coefficients in P on each triple except triple 1, independently. In addition allow arbitrary **quadratic** coefficients on triples r+3,...,a, and set the quadratic coefficient on the balancing triple r+2 to the negative of their sum. The first r basis triples have zero kernel quadratic coefficient. This kernel has dimension
    2r(a-1)+r(a-r-2)=r(3a-r-4).
It is invariant under every rotation: the quadratic profiles do not change and every resulting affine correction is free. All global coefficient sums remain zero. The defect of the linear-in-w quadratic lift is only affine, hence lies in the kernel. Therefore this is a subgroup of order
    3^[r(3a-r-4)+a-2].
For nonzero core w the basis coefficients z(w)e_j cannot be canceled by kernel changes, so im D_F contains P and the norm test passes. If the core w is zero, the first triple is fixed and identically zero. No one named label is fixed globally. For an actual odd source branch count s=15 (a=5), r=3 is permitted as dim U>=4, and the group order is 3^27. This is a literal degree/parameter count from the field multiplication and slope/constant slots, not numerological inference. For s=12,a=4,r=2 this recovers 3^14 with the zero first triple, while Section 2 repairs that zero carrier via a correlated constant.

This is a lower bound/construction for the unrestricted quadratic norm-gate budget, not a maximality theorem. It also does not give a subgroup whose corresponding fixed field is realized as a polynomial-value parameter. Full Selmer neutrality still fails in the first cover. The arithmetic seeded-value search and actual generator-height bound remain separate.

## Three archive lenses
- [Cross-wedge rank-metric Hodge read](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/hodge_cross_wedge_rank_metric_20261210.md): multiplying by a nonzero field element supplies guaranteed independent rows; the full-rank output on our protected quadratic basis cannot be canceled by unmarked kernel coordinates.
- [Single ternary carry at mod nine on actual primes](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/nemenyi-gilbreath-ternary-carry-mod-nine-prime-witness.md): the third-iterate quadratic term survives although an affine one vanishes. Our order-nine lift is an exact algebraic counterpart, not a claim about the prime array.
- [Long ternary clock with order-nine companion](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/littlewood_joint_ternary_smith_long_axis_order_nine_20261212.md): a joint correction changes the integral read even when the separate clocks agree. Here the correlated first-triple constant Q(w) prices the bilinear carry, allowing a nonzero projection on the formerly zero carrier.
