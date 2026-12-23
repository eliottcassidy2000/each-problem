# The hidden second and third dyadic loss: exact Jordan criterion at primitive-root primes

Archive rotation 5866. Read [GRH dyadic transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_collatz_dyadic_transport_20261208/README.md), [preceding golden clock](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/golden_collatz_square_sum_harmonics_20261208) and [following deterministic marked frequency](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_deterministic_frequency_marked_boards_20261208). Connections: [three-letter exact CRT clock](hadamard-archive-5865-exact-balanced-word-crt-clock.md), [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/hidden-mixed-direction), [marked lattice](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-integral-lattice). Cauchy's integral reflection module and Riemann's confluent moment receiver distinguish Jordan delay from a rational trace. Shannon's suffix denominator receiver motivates finding the first genuinely new hidden bit rather than retaining every observation.

Let A=2P act on functions modulo m by
A f(x)=f(x/2)+f((3x+1)/2).
The source gives exact dim ker A from even cycles of multiplication by 3. Here we classify the next two powers on a whole prime-power family. Suppose p>=5 and 3 is primitive modulo p^2, hence every p-power. Let m=p^a. Orthogonally split functions by exact additive conductor (functions mod p^j with fiber mean zero over mod p^(j-1)); A and its adjoint preserve these layers, since affine unit maps commute with fiber averaging. At each layer there is exactly one kernel line: write c=-1/4, R(y)=3y+1/2=3(y-c)+c, and K(y)=chi((y-c)/p^(a-1)) on y=c mod p^(a-1), zero elsewhere, with chi the Legendre character (chi(0)=0). On the primitive layer of m this is the alternating line in the last annulus. That each layer has one line follows from 3 having one even orbit on every nonzero valuation annulus. The left kernel is L(y)=K(y/2). For a=1, inner product <L,K>=-chi(2) by the quadratic-character correlation across the distinct centers c,2c; hence the Jordan block at zero has size exactly one.

For a>=2, the two last annuli are disjoint; <L,K>=0, so the block has size at least two.

## Exact third-loss criterion

Write l=phi(p^(a-1)) and take the unique s in [0,l-1] with 3^s=-2 mod p^(a-1). Then the unique zero Jordan block on the primitive layer has size at least three if and only if
  3^s + 3^l + 1 = 0 mod p^a.
Otherwise its size is exactly two.

Proof: A f=K reduces to f(y)+f(R y)=K(2y). RHS supported on y=c/2 mod p^(a-1), in the full unit orbit about c. Enumerate it by y_i=R^i(c/2). The only nonzero RHS permitted indices i=jl; since l even and (3^l-1)/p^(a-1)=B is nonzero mod p, these RHS values are a fixed sign times chi(j). Set g_i=(-1)^i f(y_i). The recurrence gives g_{i+1}=g_i-(-1)^i K(2y_i), so choose g_0=0. For i=s+ul, since s is nonzero (p>=5), g_i equals a fixed nonzero sign times -sum_{j=0}^u chi(j). This integer solution closes because chi sums to zero. On the other cycles set f=0; subtract its lower-conductor projection if needed. The left kernel is primitive, so this cannot change <L,f>.

The L support in that unit orbit is exactly i=s+ul. Put D=(3^s+2)/p^(a-1) mod p. The last coordinate of y_i/2-c is a nonzero fixed multiple of D-2Bu. Hence <L,f>, up to a nonzero sign, is the cyclic correlation
 C(t)=sum_{u mod p} chi(u+t) sum_{j=0}^u chi(j), t=-D/(2B) mod p.
C(0)=(p-1)/2 and C(t+1)-C(t)=-sum_u chi(u+t)chi(u), i.e. -(p-1) at t=0 and +1 everywhere else. Thus C vanishes precisely at t=(p+1)/2, or D=-B. This is the displayed modular criterion. A third chain exists exactly when f is orthogonal to the sole left kernel on the layer. Adding any kernel multiple to f cannot alter the pairing (its pairing with L is zero). This proves necessity and sufficiency.

The old 5 and 19 clocks now have a precise distinction from a general primitive prime: all tested layers at 5,7,17,19,29 have size exactly two after the first. But p=173,a=2 has s=137,l=172, 3^137=10551 and 3^172=19377 mod 29929. Their sum plus one is 29929. Also 3^86=-1 mod173, 3^4=81 mod173; hence 3 primitive and the lift is primitive. The third loss is real. The exact cycle solver below shows the size is **exactly three** there, by solving the two chain equations and producing a nonzero pairing against the left kernel at the third link.

## Exact reproducible chain checks (integer recurrence, no floating point or modular-rank inference)
```js
function analyze(p,a){
 let m=p**a,lo=m/p,l=lo-lo/p,inv2=(m+1)/2,c=(m-inv2*inv2%m)%m;
 let chi=Array(p).fill(-1);chi[0]=0;
 for(let i=1;i<p;i++)chi[i*i%p]=1;
 let K=Array.from({length:m},(_,x)=>{let z=(x-c+m)%m;return z%lo===0?chi[z/lo]:0});
 let L=K.map((_,x)=>K[x*inv2%m]);
 let dot=f=>f.reduce((s,x,i)=>s+x*L[i],0);
 // Return an integral primitive-layer preimage, scaled by 2p.
 function solve(rhs){
  let visited=Array(m).fill(false),f=Array(m).fill(0);
  for(let y=0;y<m;y++){
   if(visited[y])continue;
   let cyc=[],z=y;do{cyc.push(z);visited[z]=true;z=(3*z+inv2)%m}while(z!==y);
   let v=0;for(let t of cyc)v=2*rhs[2*t%m]-v;
   if(cyc.length%2===0&&v!==0)throw Error("not solvable");
   v=cyc.length%2===1?v/2:0;
   for(let t of cyc){f[t]=v;v=2*rhs[2*t%m]-v}
  }
  let sums=Array(lo).fill(0);for(let i=0;i<m;i++)sums[i%lo]+=f[i];
  f=f.map((v,i)=>p*v-sums[i%lo]);
  for(let x=0;x<m;x++)if(f[x*inv2%m]+f[(3*x+1)*inv2%m]!==2*p*rhs[x])throw Error("equation");
  return f;
 }
 let f=solve(K),first=dot(f);
 let s=0,t=1;while(t!==lo-2){t=t*3%lo;s++}
 let r=1,u=1;for(let j=0;j<s;j++)r=r*3%m;for(let j=0;j<l;j++)u=u*3%m;
 if((first===0)!==((r+u+1)%m===0))throw Error("criterion");
 return {p,a,s,l,first,second:first===0?dot(solve(f)):null};
}
for(let x of [[5,2],[5,3],[5,4],[7,2],[7,3],[17,2],[19,2],[29,2],[173,2]])
 console.log(analyze(...x));
```
At (173,2), first pairing=0, second pairing=2,753,468. The nonzero number cannot be killed by choosing alternative first or second preimages: any difference of second preimages is a linear combination of f and K on the primitive layer, both annihilated by L. Thus the block is length three. At 25 and 361 the full module has first/second nullities 2,3; at 29929 the two layers have blocks of sizes 1,3 so nullities 2,3,4. These are hidden zero modes of the averaged affine observable, not off-line zeros of L-functions. No GRH or deterministic Collatz descent result follows. The exact modular exception identifies a real new layer where the previous one-step marked read cannot substitute for the full time-ordered nilpotent register.
