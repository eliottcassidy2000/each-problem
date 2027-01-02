# Trace-zero norm candidates must occupy every tame totally ramified direction

This is a distinct sieve from the norm-only local character bank and the supplied-field [derivative-dual Thue compiler](https://github.com/eliottcassidy2000/each-problem/commit/69ff838e2ca34bb003eb11dfde3d5df1fa355706). It applies even to rational elements of a cubic field, not just integral generators. It does not settle the global powerful-neighbor constraint.

## Local trace veto
Let L/Q be cubic and q != 3 a totally ramified rational prime. Write Q for its unique prime, with Q^3=(q), and normalize v_Q(Q)=1. For every nonzero trace-zero alpha in L, 
    v_q(Norm(alpha)) = v_Q(alpha) is NOT divisible by 3.
Indeed if v_Q(alpha)=3k for an integer k (including negative k), then beta=alpha/q^k is a local unit with trace zero. The filtration of O_L/qO_L by Q has three one-dimensional F_q composition factors. Multiplication by beta acts by the same nonzero residue b on all three, so Tr(beta) = 3b mod q, nonzero. Contradiction. This proof works at 2 when it is totally ramified, but not at 3. No conclusion is claimed at split 2. In particular the norm-only local condition is genuinely weaker than the trace-zero norm condition; any global field norm omitting one tame direction cannot be a trace-zero field norm, even with arbitrary denominators. Multiplying the desired norm by a rational cube cannot evade this veto.

## Intersect the cubic-symbol Laplacian with the full-support torus
Suppose tame marked primes q_i != 3 are totally ramified, and a known canonical norm exponent vector a has every a_i nonzero modulo 3. Use x_i=e_i/a_i in F_3 to normalize any candidate norm exponent vector e. The cubic-residue local norm veto has row q
    sum_{p != q} a_p chi_q(p)(x_p-x_q)=0
at q=1 mod 3, provided the whole norm support is included (or extra fixed contributions have been accounted for). Thus its kernel K contains the constant vector 1. The trace veto demands x in (F_3^*)^t, STRICTLY stronger than x nonzero.

If dim K=2 write K=span(1,w) with nonconstant w. For a vector c*1+d*w, d!=0, full support is equivalent to -c/d being absent from the set of entries of w. Consequently the number of full-support noncanonical projective lines is exactly 3-|{w_i}|, independently of the choice of affine basis w. There is no such line if w uses all three symbols; if w uses two, exactly one remains. Including the canonical line, the full-support PROJECTIVE line count is 4-|{w_i}|. This is a nonlinear full-support sieve, not a claim that the actual principal ideal relation kernel has dimension one.

## Literal example and replay
D=7*31*241=52297, f(T)=T^3-D C T-D, C=201. It is Eisenstein at each of 7,31,241, totally real by positive cubic discriminant D^2(4DC^3-27). For the other two primes the (q-1)/3 powers modulo each q are respectively (2,2), (25,25), (15,15). Choose the cubic characters so each pair is +1. Since a=(1,1,1), all three rows are x1+x2+x3=0 in F_3. The nine kernel vectors comprise zero, the two constant nonzero vectors, and the six permutations of (0,1,2). The latter six are impossible as trace-zero norms by the first lemma, regardless of rational denominators or actual principal-class calculations. Thus the canonical projective line is the only trace-zero-compatible line on this whole bank. This does not assert that its second nonzero vector has a generator or that the parameter gives a powerful neighbor.

Independently checked cubic powers and all nine kernel vectors, plus the affine support count on all 9,816 nonconstant vectors of length 2..8:

```js
let p=[7,31,241];
console.log(p.map(q=>p.filter(r=>r!==q).map(r=>{
 let v=1;for(let i=0;i<(q-1)/3;i++)v=v*r%q;return v;
})));
let kernel=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)
 if((a+b+c)%3===0)kernel.push([a,b,c]);
console.log(kernel,kernel.filter(x=>x.every(Boolean)));
let checks=0;
for(let m=2;m<=8;m++)for(let i=1;i<3**m;i++){
 let w=Array.from({length:m},(_,j)=>Math.floor(i/3**j)%3);
 if(new Set(w).size<2)continue;
 let count=0;
 for(let a=0;a<3;a++)for(let b=1;b<3;b++)
  if(w.every(x=>(a+b*x)%3!==0))count++;
 if(count!==2*(3-new Set(w).size))throw Error("count");checks++;
}
console.log(checks);
```

Archive links: [exact versus noisy trace](https://github.com/eliottcassidy2000/math/commit/b4eabcb81636b4a3ef35f1556ec076a2a61be1b1), [literal joint Kummer chart](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb), [integral saturation](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8). Unlike the pure norm symbol, the trace is a separate register. Next: general dimension k full-support intersection can be counted as the characteristic polynomial of the coordinate hyperplane arrangement at 3; use this to prune candidate lines, not to assert principal relations or a uniform height bound. 
