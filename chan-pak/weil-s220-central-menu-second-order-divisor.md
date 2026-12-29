# Second-order divisor asymptotic for all twelve central templates

Transfer 590, index 5237, opus S82. Source: [archived one-apex mass addendum](https://github.com/eliottcassidy2000/math/commit/c940db05a44f878337083945e0a9433b6a21fcf5), [THM-4885](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4885-one-apex-join-representation-mass-pi2-over-12.md). Extend our [first-order theorem](https://github.com/eliottcassidy2000/each-problem/commit/8f8d8019fd7206ea15eb5fa3d332e4be387abc40) for the full twelve-template menu, **ordered** physical pairs u,v>=2. This is not a solution of Hardy's circle conjecture or pointwise coverage of odd Hamilton numbers.

## Theorem

Use tau(u)=(g(u),u mod 2,u,1), g(1)=1, g(2h)=g(h), g(2h-1)=g(h)+h-(h mod 2) for h>=2. Let Psi_W(u,v)=tau(u)^t A_W tau(v), A_W=Q M_W as in the first-order theorem, and f(x,y)=axy+bx+cy+d from the leading 2-by-2 block (coordinates D,U). Put

    C = integral_[0,1]^2 1/f,
    L = integral_[0,1]^2 (log f)/f.
    row_u = tau(u)^t A_W = (alpha_u,gamma_u,beta_u,delta_u),
    I_W(u) = integral_0^1 dy/(alpha_u y+beta_u).
    kappa_W = lim_(T -> infinity) [sum_(2<=u<=T) I_W(u) - C log T].

For the transposed matrix define kappa_{W^t} identically. Both limits exist with truncation error O_W(T^-1/2). Then

    R_W(X) = C X log X + (kappa_W+kappa_{W^t}-C-L) X + O_W(X^3/4).

This counts parameter pairs, not distinct tournaments or distinct output heights. The leading coefficients can coincide while second-order coefficients differ.

## Proof

The prior result gives the exact dyadic net: for B=2^k, B<u<=2B, an address A ranges over 0..B-1 and u=B(2-rev_k(A)/B), g(u)/u=A/B+O((k+1)/B). The coordinates (u/B,A/B) occupy one point per rectangle in a grid with 2^floor(k/2) by 2^ceil(k/2) cells. Weighted Lipschitz sums have error O(B^-1/2+(k+1)/B) after normalization. For an interval of the first coordinate, the same estimate holds: only one vertical band of grid rectangles is cut by a truncation, at cost O(B^-1/2). All twelve matrices and transposes have nonnegative leading entries, d>=1, and actual row coefficients alpha>=0, beta>0; beta/u is uniformly bounded below. This follows by the matrix certificate and g recurrence of the first-order proof (for the transpose the row is the original column; finite small rows use the displayed matrices; large rows have leading nonnegative coefficients and positive beta/u).

Write x_u=g(u)/u and I(x)=integral dy/f(x,y). Then I_W(u)=I(x_u)/u+O_W(u^-2). On each full shell the harmonic sample differs from C log 2 by O_W(B^-1/2+(k+1)/B). A partial shell through T differs from C log(T/B) by the same bound. The tail of these errors is O_W(T^-1/2), proving convergence and the truncation estimate. Transposition exchanges x,y, leaving C unchanged.

For a fixed row, the first-order argument gives

    r_W(u;X) = X I_W(u)+O_W(sqrt(X/u+1)).

The truncated row v<=T likewise equals

    integral_0^1 min(T,X/(alpha_u y+beta_u))dy + O_W(sqrt(T+1)).

Indeed on each dyadic shell of v the normalized inequality is a monotone graph with a possible vertical truncation. The parity and constant sidecars and the bit-reversal approximation alter its threshold by O_W(k+1) in units of X/u. The area error in physical v units is O_W(k+1), the boundary-grid error O_W(sqrt(B)); summing through T gives O_W(sqrt(T+1)), uniformly in X and u. Allowing v below 1 changes the integral by at most 1.

Now use the physical lower bound Psi>=uv/2 from the archive. Set T=floor(sqrt(2X)). No counted pair has both coordinates greater than T. Thus the exact hyperbola split is

    R_W = sum_(2<=u<=T) r_W(u;X)
        + sum_(2<=v<=T) r_{W^t}(v;X)
        - S_W(X,T),

where S counts pairs in the square 2<=u,v<=T. The first two sums together are

    X(2C log T+kappa_W+kappa_{W^t})+O_W(X^3/4),

using sum sqrt(X/u+1)=O(X^3/4) and X T^-1/2=O(X^3/4).

For S sum the truncated row formula. Replacing its two leading row coefficients by u(a x_u+c),u(b x_u+d) costs O_W(X/u²) per row where it is not saturated at T. For u<=c_W T with a sufficiently small fixed positive c_W both capped integrals equal T (all row coefficients are O_W(u)); the sum of remaining replacement errors is O_W(X/T)=O_W(T). Hence S equals

    sqrt(X) sum_(2<=u<=T) F(u/sqrt(X),x_u)+O_W(X^3/4),
    t=T/sqrt(X),
    F(a,x)=integral_0^1 min(t,1/[a f(x,y)])dy.

At a=0 take F=t. For t near sqrt(2) this function is uniformly Lipschitz on [0,t]×[0,1]: it is constant near a=0 and f is positive. Applying the same dyadic net to each shell, including the last partial shell, shows that the sum differs from sqrt(X) integral_0^t integral_0^1 F(a,x)dx da by O_W(sqrt(T)+log²(T+2))=O_W(sqrt(T+1)). The missing initial interval contributes O_W(1). Therefore

    S_W=X integral_[0,1]^2 area{a,b in [0,t]: ab<=1/f(x,y)} dx dy
          + O_W(X^3/4)
       =X(C+L+2C log t)+O_W(X^3/4).

The last equality is the elementary hyperbola area (1+log(f t²))/f since f>=1 and t²>1 for large X. Subtracting gives the claimed expression because 2 log T-2 log t=log X. QED.

## Two normalization checks

For W empty, f=1, alpha_u=1,beta_u=u-1 and I_W(u)=log(u/(u-1)); the harmonic sum telescopes, giving kappa=0 and second coefficient -1 exactly. Here Psi=uv-u-v+g(u)+g(v)+1+(u mod 2)(v mod 2)-(u mod 2)-(v mod 2), not the ordinary integer divisor count.

For W=J symmetry and f=1+xy give C=pi²/12. The archive includes singleton indices u=1, whereas our theorem excludes them. The missing row has I_J(1)=log 2, so including both singleton edges adds 2 log 2 to the ordered second coefficient. Dividing by two for unordered pairs changes the diagonal by only O(sqrt X). With singleton included, the unordered second coefficient approximates -.238872 (N=2^21), consistent with the archived -.2388732. This is not a certified decimal interval.

Numerical illustrations (finite N=2^18, midpoint integration; not used as a proof):

| W | C | second coefficient |
|---|---:|---:|
|empty|1|-1|
|J|.822467| -1.864026|
|JJ|.480453|-1.408446|
|JJJ|.250181|-.881544|
|JOZJ|.136716|-.570464|
|JJZJ|.160151|-.643781|
|JJJJ|.136716|-.564706|
|JOOZJ|.069232|-.335716|
|JJZZJ|.096091|-.437845|
|JOZJJ|.072376|-.346820|
|JJZJJ|.084028|-.390012|
|JJJJJ|.074647|-.354105|

Replay:
```js
const O=[[1,0,0,0],[0,0,0,0],[0,0,2,0],[0,0,0,1]],Z=[[1,-1,1,0],[0,0,0,1],[0,0,2,-1],[0,0,0,1]],J=[[1,-1,1,0],[1,-1,0,0],[1,0,1,0],[1,0,0,0]],Q=[[0,0,0,1],[0,1,0,-1],[0,0,1,-1],[1,-1,-1,1]],I=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j))),mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0))),tr=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const W=["","J","JJ","JJJ","JOZJ","JJZJ","JJJJ","JOOZJ","JJZZJ","JOZJJ","JJZJJ","JJJJJ"];
let N=1<<18,g=new Int32Array(N+1);g[1]=1;for(let u=2;u<=N;u++){let h=(u+1)>>1;g[u]=u&1?g[h]+h-(h&1):g[h]}
const Irow=(A,u)=>{let a=g[u]*A[0][0]+(u&1)*A[1][0]+u*A[2][0]+A[3][0],b=g[u]*A[0][2]+(u&1)*A[1][2]+u*A[2][2]+A[3][2];if(b<=0||a<0)throw Error("weight");return a?Math.log1p(a/b)/a:1/b};
for(let w of W){let M=I;for(let c of w)M=mul({O,Z,J}[c],M);let A=mul(Q,M),[a,b,c,d]=[A[0][0],A[0][2],A[2][0],A[2][2]],C=0,L=0,K1=0,K2=0;
 for(let i=0;i<100000;i++){let x=(i+.5)/100000,base=b*x+d,slope=a*x+c,z=base+slope;if(slope){C+=Math.log(z/base)/slope/100000;L+=(Math.log(z)**2-Math.log(base)**2)/(2*slope)/100000}else{C+=1/base/100000;L+=Math.log(base)/base/100000}}
 let AT=tr(A);for(let u=2;u<=N;u++){K1+=Irow(A,u);K2+=Irow(AT,u)}
 K1-=C*Math.log(N);K2-=C*Math.log(N);console.log(w||"empty",C,K1+K2-C-L)
}
```

## Cross-links and scope

[Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) keep the normalized address; [fixed/moving Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) distinguish the two harmonic limits; [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) motivates subtracting precisely the common square. The peer's [divisor/Farey cusp cutoff](https://github.com/eliottcassidy2000/each-problem/commit/5f0cd1c9e92399b3b46f76ff86e6693d3547e584) likewise keeps a physical boundary rather than extrapolating area.

Even a sharply known mean does not establish the missing-height distribution. The next test is a second-moment bound with named collisions, or a near-diagonal residue estimate. The S82 finite 2^35 scan is archival evidence, not independently rerun here.
