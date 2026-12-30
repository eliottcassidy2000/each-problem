# Explicit p-adic open boxes and the constructive CT–Salberger Type I slice

2026-12-30. Independent implementation of the arithmetic local interface in [Colliot-Thélène–Salberger, Arithmetic on Some Singular Cubic Hypersurfaces, §§2–3](https://www.imo.universite-paris-saclay.fr/~jean-louis.colliot-thelene/CTSalberger.pdf#page=4), combined with the [polar-minor local compiler](https://github.com/eliottcassidy2000/each-problem/commit/4c6fa7c8ec213d6b395447ba6037f79b65dc6f4d) and the [exact mixed norm surface witness](https://github.com/eliottcassidy2000/proven-conjectures/commit/c709fc297cbce7620e1960a9b9b70bb09027dc3f). This is a constructive Type I proof and an explicit open-box lemma, not a claim about smooth general cubic surfaces.

## 1. Effective avoidance of an arbitrary proper closed locus at p

Given a nonconical geometrically integral homogeneous integer cubic F, a p-adic projective point, and any integer homogeneous polynomial H not identically zero on F=0, find a point with H nonzero and a bounded-precision neighborhood, primitive recursively, without a general p-adic QE.

Choose any full gradient-column minor D, delta=v_p(D). The polar compiler gives a smooth primitive local point P with one gradient coordinate of valuation <=3delta, and approximates it to any supplied precision by its one-coordinate Hensel iterations. In its high-polar branch before primitizing, the directional derivative of valuation <=3delta bounds the common coordinate divisibility by floor(3delta/2), so normalization losses are bounded. Pick unit coordinate j and dehomogenize by it. There is a derivative index i!=j with val <=3delta (Euler at F(P)=0, unit P_j). Call the associated variable y, the other free variables t, and a=v_p(partial_y f(P)). Let f,h be the dehomogenized polynomials. As f is irreducible, positive degree in y, and does not divide h, R(t)=Res_y(f,h) is a nonzero integer polynomial; if h has degree 0 in y, the usual resultant is h^(deg_y f). Sylvester gives R=A f+B h with integral polynomial coefficients.

Take any integral residue approximation (y0,t0) to P in this chart through p^(2a+1), with v f>=2a+1 and val partial_y f=a. Vary the free coordinates as t=t0+p^(2a+1)u, u in {0,...,deg R}^(dimension of t). Because R nonzero and the affine substitution invertible, some grid point has R(t)!=0. For every grid point the strict Hensel inequality at y0 holds and gives actual integral y(t) with f=0 and same derivative valuation. At the selected one, h(y(t),t)!=0, with valuation <=v_p(R(t)), by the resultant identity and integrality of B. This last bound is fully explicit integer arithmetic, not a lower bound on an unspecified analytic germ. The point and any desired residue of it are obtained by univariate Hensel. All degree/height costs of the resultant and grid are PR, including the case of no free variables if the nonzero resultant is constant.

Apply this with H = T_last * partial_{x0}F (or any finite product of nonzero polynomials of degree below 3 that are individually not identically zero on the cubic). That ensures a marked parameter chart T_last≠0 and a nonzero fiber derivative, even if the first polar witness lies on the singular or forbidden locus. Rational base-coordinate approximations and an actual parameter neighborhood follow by ordinary Hensel: divide by T_last, clear finitely many known coordinate and coefficient denominators, retain the marked x-derivative, and take parameter perturbation valuation > twice its derivative valuation plus the denominator losses. All those valuations are read from the finite approximation to the chosen Hensel point. The real-place version is a finite real-algebraic open feasibility and rational-box approximation (effective real QE); the polar map or smooth analytic density gives nonemptiness. Thus no unbounded local open search is hidden here.

## 2. A bounded denominator prime, without Chebotarev

For a cubic field E=Q[theta] with monic integral defining f0, a finite prime set S including the polynomial discriminant, choose integer u0 from {0,1,2,3} with A=f0(u0)≠0. Let M=prod_{p in S}p. For u=u0+A M v, f0(u)/A is integer and equals 1 mod every p in S. A bounded integer v of sufficiently large magnitude makes |f0(u)/A|>1, using the leading coefficient of this literal nonconstant polynomial and the sum of its other coefficient magnitudes. By trial division obtain a prime p0 outside S dividing that quotient. Then f0(u)=0 mod p0 with simple root (discriminant excluded), so E tensor Q_p0 has a linear factor. Only this degree-one local factor is required, not complete splitting. This is the elementary constructive Schur mechanism.

Given finite local neighborhoods of lambda at p in S, take D_S supported on S making all local target coordinates integral after multiplication, and a rational real open interval. For denominator D_S p0^e, CRT supplies numerator residue N0 mod M1, from the finitely many target residues multiplied by that denominator. The real mesh M1/(D_S p0^e) becomes shorter than the real interval, and e has an elementary PR bound. A sufficiently finer mesh retains more points than any finite guard's degree, so one avoids all forbidden parameter values. This gives lambda integral away from S union {p0}, with all the named local neighborhoods, not just arbitrary weak approximation.

## 3. Good inert finite-field fibers: exact small residue result

For E=F_(p^3), consider N(x)+Tr(q x)t^2+c t^3 with (q,c)≠(0,0). For p>=5 its gradient coefficient columns are independent: in split coordinates the first three partials have distinct quadratic products of the other two x-coordinates, while the t partial has a nonzero t^2 or t*x coefficient and no such product. Thus Chevalley–Warning gives a primitive projective zero and the polar-minor mechanism (delta=0) gives a smooth zero over F_p. To see the finite-field statement directly, at a singular zero P choose a direction Y with q_P(Y) nonzero (a nonzero degree-2 polynomial is nonzero on a grid of three field elements); then q_P(Y)Y−F(Y)P is a nonzero smooth zero since its derivative along P is q_P(Y)^3. Inert norm at infinity is anisotropic, so every nonzero projective zero has t≠0. At p=2,3 the small explicit field tables below supply an affine zero with nonzero x-gradient for all (q,c)≠(0,0). If q=c=0 the only affine zero x=0 is singular. The exact criterion is therefore (q,c)≠(0,0) for every rational prime. 46,319 finite pairs over p=2,3,5,7,11,13 were checked (all pass). This independently avoids the qualitative N0 in §2, though one can retain 2,3 in the exceptional prime set for convenience. At a split prime E has a rational singular axis and the noncone polar argument gives local points.

## 4. Type I arithmetic

In the source Type I normal form F=N_E(x)+sum_i x_i Q_i(T)+C(T), E field, the common gcd of the conjugate Q_i and C has degree at most one. With a binary base, put the possible common linear factor at infinity; Bezout in the remaining affine parameter over the splitting field yields sum A_i Q_i(t,1)+B C(t,1)=1. Clear denominators and put their primes, the field basis discriminant, 2,3 and all input-denominator primes in S. At every p in S obtain the local projection neighborhoods from section 1 (local YES known by the polar-minor test). Choose the bounded denominator prime p0 and lambda by section 2. At p outside S other than p0, Bezout ensures the fiber coefficients cannot all reduce to zero when lambda integral; if the cubic field is inert, use section 3, and if split use a rational singular axis. At p0 use that same axis over Q_p0 even if lambda is nonintegral. The fiber is geometrically integral and noncone by the literal source lemma, since the Q_i are conjugate and cannot vanish simultaneously with C; exclude the finite bad geometric parameters via the same real mesh. Thus it is everywhere locally soluble and its three conjugate singular axes are present. The known surface norm-plus-trace compiler and the classical singular Hasse principle now give the actual bounded rational point. The full Type I ambient affine mark can subsequently be avoided by the bounded polar/conjugate-secant compiler once a seed is obtained.

For more than two base coordinates, follow the actual line reduction of §3. Choose a rational M0 with bounded coordinates avoiding the simultaneous vanishing locus and common hyperplane, using its nonzero polynomials on a degree grid. Its explicit noncone surface fiber has finite local failure bank S1 from any nonzero gradient-column minor. At p outside S1 that surface fiber supplies local points of the eventual line restriction. At places in S1, choose marked open boxes on the full ambient cubic by section 1, with smooth projection, and approximate their base coordinates by M. The geometric condition that the line M0M avoid the residual codimension>=2 base locus and be transverse to the single common hyperplane defines a nonempty Zariski open in M: the set of directions through M0 hitting any residual base point has projective dimension at most base dimension minus two, so cannot exhaust line directions. ACF elimination of the line incidence computes a nonzero polynomial for a principal open inside that permissible set. The choice of M by rational weak approximation can be bounded explicitly: put the local parameter boxes in compatible rational affine coordinate charts, choose a common CRT denominator mesh (if needed, a new prime outside S1 by the elementary denominator construction), and refine the real mesh so each coordinate has at least degree+1 sample values inside its interval. The principal nonvanishing grid then chooses a good line. One must not insist on the same original projective chart when it is a forbidden local chart; the open-box lemma supplies any prescribed nonzero base coordinate on every local field. The restriction to this line has binary base, common gcd at most one and local points at all places. Apply the binary compiler above. This proves PR positive witness extraction from everywhere local solubility in the actual Type I normal form, with the already established bounded singular-surface and marked escape subroutines; Type II and III use different normal forms.

## Replay

```js
let total=0, fields=[];
for(const p of [2,3,5,7,11,13]){
 const mod=x=>(x%p+p)%p;
 let irr=null;for(let a=0;a<p&&!irr;a++)for(let b=0;b<p&&!irr;b++)if(Array.from({length:p},(_,x)=>mod(x*x*x+a*x+b)).every(x=>x))irr=[a,b];
 if(!irr)throw Error("no irreducible depressed cubic "+p);
 const [a,b]=irr;
 const V=Array.from({length:p**3},(_,i)=>[i%p,Math.floor(i/p)%p,Math.floor(i/p**2)]);
 const mult=(x,y)=>{let z=[0,0,0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)z[i+j]+=x[i]*y[j];for(let k=4;k>=3;k--){z[k-2]-=a*z[k];z[k-3]-=b*z[k]}return z.slice(0,3).map(mod)};
 const tr=x=>mod(3*x[0]-2*a*x[2]);
 const pow=(x,r)=>{let y=[1,0,0];while(r){if(r%2)y=mult(y,x);x=mult(x,x);r=Math.floor(r/2)}return y};
 const norm=V.map(x=>pow(x,p*p+p+1)[0]),adj=V.map((x,j)=>j?pow(x,p*p+p):[0,0,0]);
 const T=V.slice(0,0);const basis=[[1,0,0],[0,1,0],[0,0,1]];
 let counts=0,fail=[];
 for(let l=0;l<V.length;l++){
  const q=V[l],L=basis.map(y=>tr(mult(q,y))),good=new Uint8Array(p);
  for(let j=0;j<V.length;j++){
   let x=V[j],u=adj[j];
   if((u[0]+q[0])%p===0&&(u[1]+q[1])%p===0&&(u[2]+q[2])%p===0)continue;
   good[mod(-norm[j]-L[0]*x[0]-L[1]*x[1]-L[2]*x[2])]=1;
  }
  for(let c=0;c<p;c++)if(l!==0||c!==0){counts++;if(!good[c])fail.push([l,c]);}
 }
 total+=counts;if(p>=5&&fail.length)throw Error(JSON.stringify({p,fail}));
 fields.push({p,counts,fail:fail.length,first:fail[0]||null});
}
return {total,fields};
```

## Archive lenses

- https://github.com/eliottcassidy2000/abstract-structures/commit/6cfb3989dffe091660668c81eb3db2fb3b065938 : common contact resultant distinguishes simultaneous local reads from independent renewal; our resultant certifies the literal guard derivative in a Hensel chart.
- https://github.com/eliottcassidy2000/abstract-structures/commit/f06b69db303a9be8e6b92e6318498f4885c9f97f : weighted resultant and missing pivot addresses; the named local coordinate, not generic smoothness, must be retained.
- https://github.com/eliottcassidy2000/abstract-structures/commit/dba4f29c9b3681054d8d28dff9c30c06072f5572 : derivative resultant recursion for marked quotient, illustrating an exact finite eliminant rather than ad hoc precision.

This is the explicit arithmetic complement to Ramanujan's CT–Salberger Type I outline; it does not prove the Type III twist bank or address general smooth cubics or I Sigma_1 formalization.