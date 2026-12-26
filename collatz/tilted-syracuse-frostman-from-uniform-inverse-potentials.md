# Uniform inverse potentials imply Frostman bounds for a tilted Syracuse measure

This is a transfer from weighted inverse-word control to a 3-adic random affine measure, not an integer orbit convergence result. The ordinary mean-two Syracuse random variable and stationary affine construction are described in [Tao, Almost all orbits of the Collatz map attain almost bounded values, section 1](https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/almost-all-orbits-of-the-collatz-map-attain-almost-bounded-values/1008CC2DF91AF87F66D190C5E01C907F). Here the mean is FOUR, a different tilted law.

Let U=Z_3^* with normalized Haar measure, T_e(x)=(3x+1)/2^e for e>=1, and define
```
A_z f(y) = sum_{e>=1: (2^e y-1)/3 in U} z^e f((2^e y-1)/3).
F_L(z,y) = A_z^L 1(y).
```
All intermediate unit guards are retained. At q=3/4, the probability law on positive e with weights q^e/3 is geometric of mean four. Every T_e sends U into U, contracts by 1/3, and changes Haar mass by 1/3. Thus A_q is exactly its Markov density operator; in particular integral F_L(q,y)=1. The law of L independent maps applied to any starting point in U has a residue modulo 3^L independent of that starting point. These compatible residues define the unique stationary measure mu of the tilted random affine process. In each cylinder B of depth L, mu(B)=integral_B F_L(q,y) dHaar(y).

**Transfer theorem.** Suppose 0<z<q and a bounded positive potential h with inf h>0 satisfies A_z h <= sigma h, sigma<=1. For q<r<1 put
```
u = log(q/z)/log(r/z)
b(r) = (r+r^3)/(1-r^6)
d = 1 - ((1-u)log(sigma)+u log(b(r)))/log 3.
```
Then for every depth L and every cylinder B, mu(B) <= (3/2)(sup h/inf h)^(1-u) 3^(-d L). Consequently the Hausdorff dimension of the measure is at least d (Frostman's mass-distribution argument). In particular a sequence of potentials with z tending to 3/4 and sigma<=1 proves full dimension, without asserting absolute continuity.

Proof: F_L(z,y)<= (sup h/inf h) sigma^L. For any unit y, legal e have one parity and exclude exactly one of the three residues of that parity mod 6 (the inverse child divisible by 3). So A_r 1 <= b(r), giving F_L(r,y)<=b(r)^L. The complete word sum F_L is log-convex in z by Holder's inequality, since q=z^(1-u)r^u. The pointwise bound F_L(q,y)<= (sup h/inf h)^(1-u) (sigma^(1-u)b(r)^u)^L follows. Integrate over the cylinder, whose normalized Haar mass is (3/2)3^(-L) for unit cylinders. Nonunit cylinders have zero mass. This proves the claimed bound.

An important normalization: the critical value q=3/4 is forced by the density identity, not by the typical real drift of the ordinary geometric-mean-two law. Better subcritical uniform inverse weights control rare stationary cylinders, rather than only the average over roots.

## Independent exact small certificate

A small self-contained positive potential at z=74/100 is verified on unit residues mod 3^8 with all three lifts. Take E=80, integer scale S=10^8, upward-rounded weights w_e=ceil(S z^e). The sum of all omitted weights is bounded by tau/S, where tau=ceil(S*z^(E+1)/(1-z)). With integer h on units mod M=3^8, for a lift y mod 3M form
```
V(y,h) = tau*max(h) + sum_{e<=E legal} w_e h[((2^e*y mod 3M)-1)/3].
```
Starting from h=1, iterate h_new(a)=1+ceil(max_{y lifts a} V(y,h)/S). At the 49th check, h has maximum 51 and every lift obeys V(y,h)/(S*h(a)) <= 0.99926371244. This includes the entire infinite exponent tail, even illegal tail exponents. All arithmetic below except the printed ratio is integer and within exact safe Number bounds. The guard check excludes nonunit children. With r=0.8738 and sigma=0.999264, the theorem gives d>0.9255.

Replay (plain JavaScript):
```js
const M=3**8,N=3*M,P=7400,Q=10000,S=100000000,E=80;
const w=[]; let a=1n,b=1n;
for(let e=1;e<=E+1;e++){
  a*=BigInt(P);b*=BigInt(Q);
  w[e]=Number((BigInt(S)*a+b-1n)/b);
}
const tau=Number((BigInt(S)*a*BigInt(Q)+b*BigInt(Q-P)-1n)/(b*BigInt(Q-P)));
let ids=new Int32Array(M).fill(-1),rs=[];
for(let i=1;i<M;i++)if(i%3){ids[i]=rs.length;rs.push(i)}
let dst=new Int32Array(N*E).fill(-1);
for(let y=1;y<N;y++)if(y%3){
  let x=y;
  for(let e=1;e<=E;e++){
    x=2*x%N;
    if(x%3===1){let j=(x-1)/3;if(j%3)dst[y*E+e-1]=ids[j]}
  }
}
let h=new Float64Array(rs.length).fill(1);
for(let t=1;t<=49;t++){
  const H=Math.max(...h),next=new Float64Array(h.length);
  let ok=true,ratio=0;
  for(let i=0;i<rs.length;i++){
    let v=0;
    for(let j=0;j<3;j++){
      let y=rs[i]+j*M,s=tau*H;
      for(let e=1;e<=E;e++){
        let d=dst[y*E+e-1];if(d>=0)s+=w[e]*h[d];
      }
      v=Math.max(v,s);
    }
    if(!Number.isSafeInteger(v))throw Error("integer overflow");
    // Exact rational 999264 / 1000000; BigInt removes cross-product overflow.
    if(BigInt(v)*1000000n>999264n*BigInt(S)*BigInt(h[i]))ok=false;
    ratio=Math.max(ratio,v/(S*h[i]));
    next[i]=1+Math.ceil(v/S);
  }
  if(t===49){if(!ok||H!==51)throw Error("failed certificate");console.log(t,H,ratio)}
  h=next;
}
```

## Scope

The estimate is for a stationary probability measure on 3-adic units, not a claim about integer starts or unconditioned forward trajectories. A strong uniform reset certificate closer to q gives a correspondingly stronger lower dimension, but even dimension one alone does not imply Haar equivalence or a pointwise physical descent. Compare the [uniform inverse entropy growth](https://github.com/eliottcassidy2000/each-problem/commit/f88537e674287d965b64bfd1654714186a17c9b7), where a root-density counting bound is instead applied directly to integer inverse words.
