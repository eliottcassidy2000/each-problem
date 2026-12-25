# Pass 454 — Kind Pasteur S56c: exact simple seventh-cycle advantage for Paley

The [S56c archive](https://github.com/eliottcassidy2000/math/commit/7409de8dc4b66858827f709b2e33d06acdef81d0) reports trace alternation and says non-simple-walk corrections rescue Paley at length seven. The general unwrapped odd-trace alternation already has a [corrected wrap law](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97). Here we replace the qualitative seventh-cycle explanation with a closed identity.

## Theorem

For q=2m+1≡3 mod4 a prime power q≥7, let P=Paley(q), I=cyclic interval(q). Write c_j for the number of simple directed j-cycles, modulo rotation. Then
**c7(P)−c7(I)=q(q−1)(q−3)(q−5)(q+1)(3q−16)/1920 > 0.**
This applies to every Paley prime power, not just the initial primes checked in the archive. It is an exact seventh-cycle comparison and does not imply a Hamilton maximum or a termwise advantage at every longer odd length.

## Proof

1. **Exact repeated-walk correction.** For any tournament, tr(A^7)/7=c7+overlap(3,4), where overlap counts each pair of one directed triangle and one directed quadrangle sharing at least one site. To see this, expand det(I−zA) as a signed generating function of vertex-disjoint directed cycles. No cycles of length1 or2 exist. At coefficient z^7 the determinant has −c7 plus the number of disjoint triangle–quadrangle pairs. In the logarithm subtract c3*c4. Since log det(I−zA)=−sum tr(A^k)z^k/k, the identity follows. Overlap is a named pair count, not the number of common sites.

2. **Count overlap by incidences.** Both tournaments are vertex transitive and regular, so c3=q(q²−1)/24=q*m(m+1)/6 and every vertex belongs to 4c4/q quadrangles. Let t(e) count triangles containing unordered edge e and W(C)=sum of t(e) over the six unordered pairs in a quadrangle C. Every quadrangle support contains exactly two directed triangles: its induced 4-tournament is strong, hence has scores (1,1,2,2). Inclusion-exclusion on the triangle's three sites therefore gives
overlap(3,4)=c4*(12c3/q+2)−sum_{C}W(C).
For Paley, doubly regularity gives t(e)=(q+1)/4; hence W(C)=3(q+1)/2 for every C. Also c4(P)=3*(q−3)c3/8, directly from tr(A^4)/4 and the known Paley spectrum (no non-simple closed walks of length4).

For the interval, a directed arc of step s∈[1,m] lies in exactly s triangles: the next step t must satisfy s+t≥m+1. Thus the unordered pair tariff is the shorter circular distance. Every quadrangle comprises an ordered cyclic composition of q into four steps from [1,m]; no other multiple of q is possible. For a pair of opposite sites put a=s1+s2. At a∈[2,m], the count of compositions with this a is a(a−1), and there is an equal count with a replaced by q−a. The mean shorter opposite distance is therefore
Σ_(a=2)^m a²(a−1)/Σ_(a=2)^m a(a−1)=(3m+2)/4.
The four adjacent tariffs sum to q. Hence mean W(C)=q+2*(3m+2)/4=(7q+1)/4. The same composition count gives c4(I)=(m−1)c3=(q−3)c3/2.

3. **Exact traces.** The Paley spectrum gives tr(A_P^7)=m^7+m(−1+21q−35q²+7q³)/64. For the interval, a closed 7-walk has step sum j*q with j=1,2,3; inclusion-exclusion over the seven bounded positive parts gives
tr(A_I^7)=q Σ_(j=1)^3 Σ_(i=0)^(2j−1) (−1)^i binom(7,i) binom(jq−im−1,6).
A binomial with nonnegative upper argument below six means zero; higher i cannot contribute. For integer m≥3 each retained upper argument is nonnegative. Expand using the falling product for binom(·,6), combine with step 2 and divide traces by seven. The difference simplifies to
m(m−1)(m−2)(m+1)(2m+1)(6m−13)/120,
equivalent to the stated formula. The symbolic integer polynomial replay below gives the complete simplification after clearing denominators. Positivity follows at m≥3.

## Independent replay

At q=7,11,19,23,31,43,47,59,67,71,79,83, the exact positive gaps are respectively 7,561,32718,120681,868868,7108717,12485550,52064019,114966104,164780847,319115602,432922854. These use independently enumerated triangle–quadrangle intersection bins, not the formula for their means. In particular q19 still favors Paley at length seven although the interval wins Hamilton count there. The residue phase of odd traces and simple vertex exclusion are both important; dominant eigenvalue alone is not a count of simple cycles.

```js
function add(A,B){let C=Array(Math.max(A.length,B.length)).fill(0n);for(let i=0;i<A.length;i++)C[i]+=A[i];for(let i=0;i<B.length;i++)C[i]+=B[i];return C}
function mul(A,B){let C=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]+=A[i]*B[j];return C}
function pow(A,n){let P=[1n];for(let i=0;i<n;i++)P=mul(P,A);return P}const sc=(A,b)=>A.map(x=>x*BigInt(b));
let p=[1n,2n],m=[0n,1n],b7=[1,7,21,35,35,21,7,1],interval=[0n];for(let j=1;j<=3;j++)for(let i=0;i<2*j;i++){let P=[1n];for(let h=0;h<6;h++)P=mul(P,[BigInt(j-1-h),BigInt(2*j-i)]);interval=add(interval,sc(P,(-1)**i*b7[i]))}interval=mul(interval,p); // trace *720
let paley=add(sc(pow(m,7),64),mul(m,add(add([-1n],sc(p,21)),add(sc(pow(p,2),-35),sc(pow(p,3),7))))); // trace *64
// c3=p*m*(m+1)/6; c4P=c3*3(m-1)/4, c4I=c3*(m-1)
// overlap c4P*(2m(m+1)-3(m+1)+2), I*(2m(m+1)-(7m+4)/2+2)= c4I*(4m(m+1)-7m)/2
let base=mul(mul(mul(p,m),[1n,1n]),[-1n,1n]); // c4I*6
let op=mul(base,[-1n,-1n,2n]); // overlapP*8? (3/4)/6=1/8
let oi=mul(base,[0n,-3n,4n]); // overlapI*12
// delta c7 = traceP/7 - traceI/7 - op/8 + oi/12, common 20160 (64*315,720*28,8*2520,12*1680)
let delta=add(add(sc(paley,45),sc(interval,-4)),add(sc(op,-2520),sc(oi,1680))); // 20160/(64*7)=45, 20160/(720*7)=4
let g=20160n;function gcd(a,b){a=a<0n?-a:a;return b===0n?a:gcd(b,a%b)}for(let x of delta)g=gcd(g,x);delta=delta.map(x=>x/g);let den=20160n/g;
function evalP(A,x){let s=0n;for(let i=A.length-1;i>=0;i--)s=s*x+A[i];return s}
function divLinear(A,a,b){let Q=Array(A.length-1).fill(0n),R=A.slice();for(let i=A.length-1;i>=1;i--){if(R[i]%a)return null;let c=R[i]/a;Q[i-1]=c;R[i]=0n;R[i-1]-=b*c}if(R[0])return null;return Q}
let f=[];for(let [a,b] of [[1n,0n],[1n,-1n],[1n,-2n],[1n,1n],[2n,1n],[2n,-1n],[1n,-3n]]){for(;;){let q=divLinear(delta,a,b);if(!q)break;f.push([String(a),String(b)]);delta=q}}JSON.stringify({den:String(den),f,remaining:delta.map(String)})
```

Independent exact incidence replay:
```js
function run(n,S){let a=new Uint8Array(n);for(let s of S)a[s]=1;let E=(i,j)=>a[(j-i+n)%n],v=Array(n).fill(0),p=Array.from({length:n},()=>Array(n).fill(0)),t=new Map(),c4=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){let c=0;for(let [x,y,z]of [[j,k,l],[j,l,k],[k,j,l],[k,l,j],[l,j,k],[l,k,j]])c+=E(i,x)*E(x,y)*E(y,z)*E(z,i);if(!c)continue;c4+=c;let w=[i,j,k,l];for(let h=0;h<4;h++){v[w[h]]+=c;for(let g=h+1;g<4;g++){p[w[h]][w[g]]+=c;for(let b=g+1;b<4;b++){let key=(w[h]*n+w[g])*n+w[b];t.set(key,(t.get(key)||0)+c)}}}}let c3=0,L=[0,0,0];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){if(!(E(i,j)*E(j,k)*E(k,i)+E(i,k)*E(k,j)*E(j,i)))continue;c3++;L[0]+=v[i]+v[j]+v[k];L[1]+=p[i][j]+p[i][k]+p[j][k];L[2]+=t.get((i*n+j)*n+k)||0}let overlaps=L[0]-L[1]+L[2],arr=Array(n).fill(0n);arr[0]=1n;for(let k=0;k<7;k++){let b=Array(n).fill(0n);for(let j=0;j<n;j++)for(let s of S)b[(j+s)%n]+=arr[j];arr=b}let tr=BigInt(n)*arr[0];if(tr%7n)throw Error("trace");return {c3,c4,overlaps,ov:[L[0]-2*L[1]+3*L[2],L[1]-3*L[2],L[2]],trace7:String(tr),c7:String(tr/7n-BigInt(overlaps))}}
function prime(n){for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}let R=[];for(let n=7;n<=83;n+=4){if(!prime(n))continue;let P=run(n,[...new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n))]),I=run(n,Array.from({length:(n-1)/2},(_,i)=>i+1));R.push({n,P,I,delta:String(BigInt(P.c7)-BigInt(I.c7))})}JSON.stringify(R)
```

Archive lenses: [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [the all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a), and [finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) all distinguish actual overlapping supports from an eigensum. The [peer's typed packing covariance](https://github.com/eliottcassidy2000/each-problem/commit/046f0780217f3aef88b3df75b9f88671b8d6e09b) motivates keeping the triangle–quadrangle overlap as its own register. The exact seventh-cycle advantage is narrower than the archived assertion about every odd cycle length; no unrestricted extremal theorem follows.
