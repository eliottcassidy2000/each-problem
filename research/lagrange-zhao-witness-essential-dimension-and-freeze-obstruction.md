# Lower-dimensional Zhao witness and the exact linear/frozen-coordinate barrier

Starting from the [audited 20-coordinate homogeneous cubic witness](https://github.com/eliottcassidy2000/proven-conjectures/commit/992b372be26599dbdf8a63796e5926873dda5183), one can keep the genuine standard Laplacian witness in **38 variables**, by dropping homogeneity. The original homogeneous witness uses 39 essential variables (one passive homogenizer), but its transported Laplacian has rank 38 on those essential variables. No further variable can be removed by a linear compression of these specific polynomials, and the obvious additional frozen-coordinate reductions from the opposite-sign collision all fail nilpotence.

This is a scoped lower-dimensional and obstruction result, not absolute minimality of any Zhao witness.

## 1. The 38-variable ordinary Laplacian

Set x24=1 and drop the zero component h24 in the peer's integer vector h. Write g for the remaining 19-variable map, G_t=(x-tg)^(-1) formally, and P(x,xi)=sum xi_i g_i(x). This is the already-certified nilpotent 19x19 active Jacobian and includes the original collision at t=-1/6. In these coordinates the inverse-density identity gives

    L^m P^m=0,
    coefficient of xi_1 in L^m P^(m+1)
      =m!(m+1)! [t^m] g_1(G_t),   L=sum_i d_xi_i d_x_i.

Since (G_t)_1=x1+t g_1(G_t) cannot be polynomial in t (its two collision preimages disagree at x1), the right side is nonzero infinitely often. Therefore Q=P(u+iv,u-iv) satisfies the actual ordinary 38-dimensional Laplacian identities Delta^m Q^m=0 but Delta^m Q^(m+1)!=0 infinitely often, because Delta=4L after this invertible linear change. Q has degree at most four, but is NOT homogeneous. This strengthens the 38-variable image observation in the source to the ordinary (nonhomogeneous) Laplacian statement; it does not replace the homogeneous quartic theorem.

The 40-variable homogeneous P originally did not depend on xi24. Removing it gives a homogeneous quartic in the 39 essential coordinates x_active,xi_active,x24, with the degenerate constant-coefficient operator L=sum over the 19 active pairs. All powers of P have vanishing L^m and the marked nonvanishing remains. The lost direction was isotropic: the induced quadratic symbol has rank 38, not 39. It cannot be changed by congruent linear coordinates into an ordinary nondegenerate 39-dimensional Laplacian.

## 2. Exact linear essential-variable lower bound for this witness

For P=sum xi_i g_i(x), the derivative along a constant direction (a,b) is sum xi_i Dg_i(x)a + sum b_i g_i(x). Its vanishing identically is equivalent to a common translation kernel Dg(x)a=0 and a linear relation among the output polynomials b dot g=0.

The 19 outputs are linearly independent. In order, read the unique monomials x21, x18, x19, x20, x22, x23, x2*x5, x1*x2, x1*x5, x1*x9, x1*x3, x1^2, x2^2, x1*x2*x11, x1*x2*x13, x1^2*x16, x1^2*x14, x1*x2*x3, x1^2*x2. Previously removed rows are ignored in this successive elimination; each listed monomial then belongs to just the next output in the displayed active index order.

The common translation kernel is zero: the outputs 14,15,16,10 force a1=a2=a3=0 from their quadratic monomials. Outputs 6 and 5 force a23=a22=0. In output 1 the coefficients of x14,x15 and the constant term force a14=a15=a21=0. Output 4 forces a16=a20=0. Output 2 now forces a10=a11=a18=a5=a6=0, and output 3 forces a13=a19=a4=a9=0. These exhaust all 19 directions. Hence the affine-specialized P has exactly 38 essential linear coordinates. For the homogeneous version, h15=-3x1^2*x24 already forces a24=0 as well, and the same restriction at x24=1 forces the rest; output independence is inherited from the affine slice. Its sole ignorable direction is xi24, giving exactly 39 essential coordinates. Thus no further variable drop by a linear change of these concrete witnesses is possible.

## 3. The opposite-sign collision does not permit further coordinate freezing

The pinned collision used a point at x24=1 with the 19 coordinates (p,q) in the source. There is a second collision: flip signs at indices

    N=[1,2,6,9,11,14,18,21,23]

in the source's q point. Each displayed monomial has the parity of its output index with respect to this sign change, so the 19-variable map is equivariant. The common output has only coordinate 3 nonzero, which is fixed. Direct scaled-integer evaluation gives the same image for both q and its sign mate. Their equal coordinates are

    E=[3,4,5,10,13,15,16,19,20,22].

Hence ten coordinates, not zero, are available for constant freezing if one merely wants the collision to remain. **But every one of the 1,023 nonempty subsets of those ten frozen coordinates destroys the required nilpotence.** This is not a heuristic numerical failure: at an explicitly specified rational point take the trace of powers of the active principal derivative modulo 101. Every subset has a nonzero trace in degrees 2..5. The totals at the first nonzero power are 1012,4,2,5 respectively. A nonzero reduction modulo 101 of a rational trace (denominators are powers of 16) proves it is not identically zero over C; a nilpotent matrix would have every power trace zero.

Standalone exact replay follows. Terms are represented by [coefficient, variable-index,...]; q is represented with denominator 16. The free coordinates are integers 15(i+1)+i^2+1 in zero-based active index order; frozen values use the common q values. All exponents and arithmetic in the modular derivative are small exact integers.

```js
const V=[1,2,3,4,5,6,9,10,11,13,14,15,16,18,19,20,21,22,23], q16=[16,-24,104,-36,48,24,396,24,-12,-90,-104,8,-36,-30,567,-72,104,-156,-24], E=[3,4,5,10,13,15,16,19,20,22];
const poly={"1":[[-6,14,15],[-6,21],[-9,23]],"2":[[18,1,3],[-6,10,11],[18,18],[-18,5,6]],"3":[[-6,10,13],[6,19],[24,2,2],[18,22],[-6,4,5],[-6,6,9]],"4":[[12,15,16],[-6,20]],"5":[[18,2,2],[6,22]],"6":[[6,23]],"9":[[18,2,3],[-6,2,5]],"10":[[6,1,2]],"11":[[36,1,3],[-18,1,5],[-18,3,6]],"13":[[-6,1,9],[42,2,2],[-6,3,4]],"14":[[6,1,3]],"15":[[-3,1,1]],"16":[[6,2,2]],"18":[[12,1,3,10],[-6,1,5,10],[2,1,2,11],[-24,1,2,2],[-6,3,6,10],[18,2,2,6]],"19":[[-6,1,9,10],[6,1,2,13],[42,2,2,10],[-6,3,4,10],[18,2,2,4],[18,2,3,6],[-6,2,5,6]],"20":[[-6,1,1,16],[12,2,2,15]],"21":[[3,1,1,14],[-6,1,3,15]],"22":[[-6,1,2,3]],"23":[[-6,1,1,2]]};
const p=101,mod=x=>(x%p+p)%p, inv16=19;
let hist={};
for(let mask=1;mask<1024;mask++){
 let frozen=E.filter((_,i)=>mask>>i&1), active=V.filter(i=>!frozen.includes(i));
 let x={};V.forEach((v,i)=>x[v]=frozen.includes(v)?mod(q16[i]*inv16):mod(15*(i+1)+i*i+1));
 let A=active.map(i=>active.map(j=>mod(poly[i].reduce((s,m)=>
   s+m.slice(1).reduce((sum,v,k)=>sum+(v===j?m[0]*m.slice(1).reduce(
      (t,v2,k2)=>k2===k?t:t*x[v2]%p,1):0),0),0))));
 let C=A,hit=false;
 for(let k=1;k<=5;k++){
   let tr=mod(C.reduce((s,r,j)=>s+r[j],0));
   if(tr!==0){hist[k]=(hist[k]||0)+1;hit=true;break}
   C=C.map(r=>active.map((_,j)=>mod(r.reduce((s,x,i)=>s+x*A[i][j],0))));
 }
 if(!hit)throw Error("not excluded");
}
console.log(hist); // {2:1012,3:4,4:2,5:5}
```

This leaves arbitrary affine combinations, other collision choices, nonlinear reductions, or another nilpotent map as distinct open routes. It prevents treating a preserved scalar collision as a preserved nilpotent Jacobian.

## Historical archive lenses

- [S61 witness transport ledger](https://github.com/eliottcassidy2000/math/commit/13f7df1804596beeeccc6b9b7620001e72d411ee) asks for explicit differential witness dimension rather than merely a logical implication (its historical dimension estimate is not used here).
- [S103 two-variable one-sided Hessian](https://github.com/eliottcassidy2000/math/commit/4340120196d0bd8d2cb59f0f9f74d5cb9346a23a) keeps actual isotropic directions rather than counting real coordinates.
- [S225 descent termination](https://github.com/eliottcassidy2000/math/commit/86d149b0abf7eb16703e2e2974be0568adca60ae) motivates distinguishing a formal inverse from an actual terminating polynomial inverse.

The exact coordinate freeze failure also parallels the [all-target-plane root-chart obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d5555aaf1da8ecc1bb5b2683642ee0a6f9df1aaf): preserving the visible collision is weaker than preserving the required geometry. No planar Jacobian conjecture claim.
