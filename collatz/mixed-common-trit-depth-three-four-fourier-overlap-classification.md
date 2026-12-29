# Mixed Collatz progression depth-three and depth-four common-trit classifications via Fourier overlap

Extend [mixed prime-power two-predecessor criterion](https://github.com/eliottcassidy2000/each-problem/commit/9c840c756a0f4deee03df37a0c39ff58f1ec1c8c). As there, q≥5 is prime, 2 generates the units mod q^f, e≥1, h=min(v3(q−1),e+1), D=2·3^h, E=D/3. A=3(3a+1) must be a q-unit. For h≥1 set 2^σ≡3a+1 mod3^h and j=log_2(A2^−σ) mod E. The safe map L(k) mod D is specified by 2^L≡1+3·2^−k mod3^(h+1) for k mod E. All terminology is inherited; unit ancestor additionally requires 3∤a.

**Theorem.** At h=3, every j is universal at depth two except q=163 (none) and q=379 (exclude j=1,4,12). At h=4, every j works except q=163 (none) and q=1621 (exclude j=18,21,33). These results are all-order in prime-power exponent f and the remaining ternary precision, for the specified common depth. The new general sufficient analytic fence is
```
q−2 > D sqrt(E q)
```
rather than the former q−2>(DE−1)√q. No claim that the remaining classes fail at all larger inverse depths, or that any progression converges.

## 1. Collect the safe pairs before bounding the character sum

Use R from the previous exact coset test. For target coset i mod D and adjusted source j mod E define N(i,j) as the sum, over the E safe k residues, of the number of w∈F_q excluding 0,1 with logs u=i+L(k) mod D and v=j−k mod E. Universality on nonzero target residues is equivalent to N(i,j)>0 for every i. The zero target is handled exactly by the previous proof using q∤A.

The two coset indicators expand in characters, with normalization 1/(DE). The trivial character pair in their sum contributes E(q−2)/(DE)=(q−2)/D. For any nontrivial pair the Jacobi sum has magnitude at most √q, as established self-contained in the [prime-only theorem](https://github.com/eliottcassidy2000/each-problem/commit/a6111074daebc0e7a168cd8df910a0483d27cd78). Crucially the coefficient multiplying that Jacobi sum is not E independently for each phase: it is the Fourier transform of the single E-point safe graph S={(L(k),−k)}⊂Z/D×Z/E at that character, up to a target-dependent unit phase. Orthogonality gives Σ|S_hat|²=DE·E. Cauchy–Schwarz gives Σ|S_hat|/(DE)≤√E. Hence
```
N(i,j) ≥ (q−2)/D − sqrt(Eq),
```
uniformly in the target and source marks. There is no fictitious independent coset condition. The stated strict inequality follows. In particular it holds for q>D² E+20 since q−√(D² E q)=(q−D²E)/(1+√(D²E/q))>10.

## 2. Finite exact residue scan
For h=3 the remaining bound is 52,508, for h=4 it is 1,417,196. Scan each q through the bound with D|q−1 and 2 primitive modulo q (a necessary condition for primitive modulo q^f). To avoid expensive full discrete logs, compute the logs *only modulo D and E* by raising to the powers (q−1)/D and (q−1)/E respectively and looking up the corresponding small root-of-unity table. A meeting w supplies all E allowed target pairs directly. If all DE pairs are already covered, stop scanning that prime: additional witnesses cannot destroy coverage. If not, scan all nonzero nonunit-w values through q−1 to certify actual gaps. No heuristic cutoff or randomization.

Results:
```
h=3, D=54 E=18: primes 84, total w scanned 32,257, largest scan 584
 q=163: no j
 q=379: all j except 1,4,12
h=4, D=162 E=54: primes 597, total w scanned 918,552, largest scan 3366
 q=163: no j
 q=1621: all j except 18,21,33
```
All other scanned prime banks are fully covered. For every larger q the analytic fence proves it. Prime-power lifts and precision beyond the common digits follow by the previous exact CRT argument, so this finite residue enumeration is a complete h=3,4 theorem.

Replay (all modular products <2^53, integer-exact at the two stated bounds):
```js
function sieve(n){let a=new Uint8Array(n+1);a.fill(1,2);for(let i=2;i*i<=n;i++)if(a[i])for(let j=i*i;j<=n;j+=i)a[j]=0;return a}
function pow(a,k,p){let r=1;for(;k;k=Math.floor(k/2),a=a*a%p)if(k%2)r=r*a%p;return r}
for(let h of [3,4]){
 const D=2*3**h,E=D/3,lim=D*D*E+20,pr=sieve(lim),small=[];
 for(let i=2;i*i<=lim;i++)if(pr[i])small.push(i);
 function primitive(q){let m=q-1,z=m;for(let p of small){if(p*p>z)break;
  if(z%p===0){if(pow(2,m/p,q)===1)return false;while(z%p===0)z/=p}}
  return z===1||pow(2,m/z,q)!==1;
 }
 let mod=3**(h+1),ps=[1];for(let j=1;j<D;j++)ps[j]=ps[j-1]*2%mod;
 let logs=new Map(ps.map((x,i)=>[x,i])),safe=[];
 for(let k=0;k<E;k++)safe.push([logs.get((1+3*(ps[(D-k)%D]%3**h))%mod),k]);
 let cnt=0,exc=[],scans=0,maxScan=0;
 for(let q=D+1;q<=lim;q+=D){
  if(!pr[q]||!primitive(q))continue;cnt++;
  let m=q-1,gD=pow(2,m/D,q),gE=pow(2,m/E,q),ld=new Map(),le=new Map(),xx=1;
  for(let i=0;i<D;i++){ld.set(xx,i);xx=xx*gD%q}xx=1;
  for(let i=0;i<E;i++){le.set(xx,i);xx=xx*gE%q}
  let covered=new Uint8Array(D*E),R=new Uint8Array(D*E),remaining=D*E,scan=0;
  for(let w=2;w<q&&remaining;w++){
   scan++;
   let u=ld.get(pow(w,m/D,q)),v=le.get(pow(w-1,m/E,q)),loc=u*E+v;
   if(R[loc])continue;R[loc]=1;
   for(let [l,k] of safe){let i=(u-l+D)%D,j=(v+k)%E,ind=i*E+j;
    if(!covered[ind]){covered[ind]=1;remaining--}}
  }
  scans+=scan;maxScan=Math.max(maxScan,scan);
  if(remaining){let missing=[];for(let j=0;j<E;j++){
   let ok=true;for(let i=0;i<D;i++)if(!covered[i*E+j]){ok=false;break}
   if(!ok)missing.push(j)}
   exc.push({q,missing});
  }
 }
 console.log({h,cnt,scans,maxScan,exc});
}
```

The new common-depth fence scales like D²E rather than D²E² because the safe graph's ℓ² Fourier budget is used before summing. Higher common depths remain accessible to this exact algorithm, but are not classified here. No assertion of convergence for an entire residue progression is made.
