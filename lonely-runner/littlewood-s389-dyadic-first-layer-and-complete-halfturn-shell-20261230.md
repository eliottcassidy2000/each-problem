# Pure prime-power first debt layer and complete n=16 half-turn shell

[S389](https://github.com/eliottcassidy2000/math/commit/dd55f9d7287e67b6643caa501d6aa22ef6f4f475) studied n=16 dyadic debt and tested only low-support punctures. Two exact results follow.

## Removing arbitrarily many speeds: the first layer at prime-power threshold

Let n=p^r>=3 be a prime power. Take any nonempty subset V of {1,...,n-1}, with any number of omissions. Let d=p^min_{v in V} v_p(v). The least unprotected endpoint debt layer, defined as denominator/n in lowest terms, is exactly d.

For any safe endpoint at reduced t=a/(ne), some owner v has e|v and (v/e)a=+/-1 mod n. In particular v_p(e)=v_p(v)>=v_p(d), so e>=d. Conversely every v is divisible by d. Write u=v/d. Choose any unit a modulo n with u_0 a=+/-1 mod n for some normalized speed u_0 coprime to p (at least one exists). All t with fraction a'/(nd), a' congruent to a mod n, are safe, because all normalized speeds lie strictly between 0 and n and a is a unit, so no phase is an integer and every distance is >=1/n. They are endpoints by the chosen owner. They are reduced because n and d are powers of p.

In fact the exact number of endpoints in this first layer is

    d * |{+u,-u mod n : u in V/d, gcd(u,p)=1}|.

The inverse map on units permutes the indicated signed residue classes, and each has precisely d lifts. Thus deleting both opposite owners at a particular unit point can remove that endpoint, but delaying the *entire* first layer from 1 to p requires omitting every speed coprime to p. In dyadic n=16, remove all eight odd speeds to move the layer from 1 to 2; subsequent layers reflect the least remaining valuation, not the average density. For composite n with several primes this argument extends whenever one speed attains all coordinatewise minimum n-prime valuations simultaneously, but incomparable valuation vectors do not furnish the same canonical unit owner. This is a marked-prime tower result, not an all-speed LRC16 proof.

## Complete normalized 2-torsion shell

For n=16 let v_1=0 and v_i in {0,8} for 2<=i<=15, after normalizing by the scalar ramp. A literal alpha cell has old-blocker set A (bins 0,15) and halfturn-blocker set B (bins 7,8), disjoint. A is nonempty. Even shifts retain the scalar ramp and block every cell. Each odd shift misses exactly when the halfturn support S contains A and avoids B. A containing the fixed anchor 1 is impossible to miss. Expanding the remaining cell monomial

    product_{i in A} X_i product_{j in B}(1-X_j)

and applying a Boolean zeta transform evaluates all 2^14 supports at once. Multiply by eight odd shifts to get the exact miss count. This is a signed-magnitude chart fiber, not only the XOR on an unmarked row.

The complete minimum misses across support sizes 0,...,14 are

    0,128,160,256,304,368,320,272,272,288,272,320,352,432,832.

The multiplicities of the minimizing support at each size are

    1,1,1,1,1,2,1,1,1,3,1,1,1,1,1.

Only the zero vector covers the entire shell. The support-one minimum is at coordinate 15, support-two at 10 and 15, agreeing with S389's sparse tests. Larger support can lower the miss count relative to a previous support (368 to 320 to 272), so a monotonic-distance proof is impossible even in this isolated shell.

## Exact runnable replay

```javascript
let n=16,k=14,N=1<<k;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let P=new Map();
for(let i=1;i<n;i++)for(let a=0;a<=n*i;a++){
 let g=gcd(a,n*i);P.set(a/g+"/"+n*i/g,[a/g,n*i/g])
}
let C=[...P.values()].sort((a,b)=>a[0]*b[1]-a[1]*b[0]),F=new Int32Array(N),S=[],terms=0;
for(let j=1;j<C.length;j++){
 let [a,b]=C[j-1],[c,d]=C[j],u=a*d+b*c,v=2*b*d,A=0,B=0;
 for(let i=1;i<n;i++){let r=Math.floor(n*i*u/v)%n;
  if(r===0||r===n-1)A|=1<<(i-1);if(r===n/2||r===n/2-1)B|=1<<(i-1)}
 if(!A)throw Error("scalar");if(A&1)continue;A>>=1;B>>=1;S.push([A,B]);
 for(let t=B;;t=(t-1)&B){let odd=0,x=t;while(x){x&=x-1;odd^=1}F[A|t]+=odd?-1:1;terms++;if(!t)break}
}
for(let i=0;i<k;i++)for(let x=0;x<N;x++)if(x>>i&1)F[x]+=F[x^(1<<i)];
let mins=Array(k+1).fill(Infinity),cnt=Array(k+1).fill(0),ex=Array(k+1).fill(0),hist={};
for(let x=0;x<N;x++){
 let j=0,y=x;while(y){y&=y-1;j++}let e=F[x]*8;
 if(e<mins[j]){mins[j]=e;cnt[j]=1;ex[j]=x}else if(e===mins[j])cnt[j]++;
 hist[e]=(hist[e]||0)+1;
 let e2=0;for(let [A,B] of S)if((x&A)===A&&!(x&B))e2++;
 if(e2!==F[x])throw Error("bad")
}
console.log({cells:C.length-1,active:S.length,terms,mins,cnt,ex,zero:hist[0]})
```

1,152 alpha cells; 1,008 active stencils; 4,588 signed monomial occurrences; all 16,384 assignments independently checked against the literal stencil count (16,515,072 tests). No full n=16 conjecture is claimed.
