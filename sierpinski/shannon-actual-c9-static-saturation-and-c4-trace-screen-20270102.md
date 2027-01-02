# Actual C9 resolvent replay and one-test C4 full-order screen at 67607

Jan 2, 2027. Inputs: [Ramanujan's first exact coefficient archive](https://app.slack.com/archives/C0CR5PHT4LR/p1798899543718099) (F0D1KS97ZBQ) and [complete bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798899791287779) (F0D2G73NR9N). Read supplied exact polynomials, generator description and verifier. All three original JSON hashes matched. No independent CM interval generation replay or kernel verification claimed. We give a new exact arithmetic replay and dyadic simplification.

## Raw C9 static content saturation

For each supplied degree-nine chart, use raw theta and beta=theta^G, G=22699 or 853. Compute beta,beta²,beta³ in the monic quotient with GMP integer operations. Let g1 be gcd of eight nonconstant coefficients of beta; g3 the gcd of ALL 56 three-by-three minors of the eight nonconstant rows of beta,beta²,beta³. These are maximal-minor contents for (1,beta) and (1,beta,beta²,beta³). For a good chart prime of class order f=9 or 3 respectively, if theta^N=theta passes, beta is scalar on each of the d/f residue components by [the projective order bound](https://github.com/eliottcassidy2000/each-problem/commit/96e371e15c72c1a12ebf22c593d17ab74f4b6cf5). Hence p divides the corresponding content.

Set Delta=abs(discriminant) of defining polynomial. Saturate any content g by g_out=g/gcd(g,Delta^bit_length(g)), computed with modular powering. This removes exactly prime support in Delta, no factorization. An ordinary gcd(N,Delta) check already handles every removed prime. Exact results:

| lane | G | beta constant bits | g1 bits | g3 bits | Delta bits | g1_out,g3_out |
|---|---:|---:|---:|---:|---:|---|
| 24737 odd | 853 | 1705447 | 10783 | 65022 | 47834 | 1,1 |
| 22699 even | 22699 | 15495291 | 448263 | 2690092 | 16845 | 1,1 |

All 56 minors evaluated per chart. Decimal positive content integers (no newline), SHA256:
- 24737 g1 44a33eb715c9bd2452e76d08dd6f4617d3cff5c21c20296d7d3973454090e6b8
- 24737 g3 1fcede3190873b80d15a42877e8dec5032c1d36a788eabe19c8a10eb89b4d016
- 22699 g1 d0b5e255c3f6c8db39156890494f9c3d820a1e59d570e98952174c4d18cb0794
- 22699 g3 641fdfabdbcfe4901d6f8614c854c96daab2211c978b4d9c55e141ca60aaf52e.

A single raw-theta test plus fixed chart discriminant gcd excludes all nontrivial C9 phases in BOTH actual lanes. This independently confirms the contemporaneous normalized chart computation, without normalizing or factoring index primes.

Original coefficient JSON hashes: C9 D=-22699 18fe3260447ef0c1abcd4766eda06c1532ffafc594907a91a1ce237c12c96f83; C5 D=-197896 dfa10b0aff2ac8cf74f6ee74def77d30d1017b207aab464d90dca1e6f08a1152; C9 D=-197896 cf6c8f836d5e3f68dca428a19497011d4399bb8c933d8cb2861abaaac5211aaa.

## Expanded splitting audit

Independent form reduction/Hensel ideal power and exact SymPy factorization, every good prime 1000<p<10000. 3181 extra comparisons; all agree. Each discriminant equals expected field discriminant times an integer square.

| chart | split | order3 | order5 | order9 | inert | excluded |
|---|---:|---:|---:|---:|---:|---:|
| 24737 C9 | 47 | 123 | – | 387 | 504 | 0 |
| 22699 C9 | 50 | 112 | – | 357 | 540 | 2 |
| 24737 C5 | 104 | – | 453 | – | 504 | 0 |

## One shifted C4 probe for 67607, or bypass it by an ordinary genus screen

D=-540856 has class group C300. For the proposed norm-uniqueness certificate only zero in Cl/Cl[2] matters: order-two C4 classes harmless, full-order4 factors matter. Let theta be integral primitive generator of the supplied degree-four chart. Choose integer c making Tr(alpha)=Tr(theta+c) in {−1,1,2,4}. At an odd good split prime p of full C4 class order4, alpha has exact degree4 mod p. If alpha^N=alpha with N=67607*2^n+1, then z=alpha^(p²−1) has order dividing both p²+1 and 67607*2^n. The prime 67607=3 mod4 cannot divide p²+1, and v2(p²+1)=1. Thus z=±1. The + case contradicts degree4; the − case gives alpha^(p²)=−alpha and trace to F_p zero, contradicting the chosen trace. One shifted power test therefore rules out full-order4 for ALL n, with no large static dyadic content. No claim to exclude order2.

Actual C4 JSON SHA256 3c0a29ad59a0f062d29147ea0a6a1158a55c7bd06d06edce02ea05d8c3ac734e. Its trace is 0 mod4; c=(4−Tr theta)/4. Translated polynomial low-high decimal coefficients one per line (final newline), SHA256 4a9ff89d0b9e276b2d8ff239186bf4f9e38e4859c21aba9b4d48c062b36a966e, unchanged discriminant bit length 28001. For n=1,3,...,99, ten proper chart-discriminant gcds and forty remaining candidates fail both original and shifted powering. This finite corroboration is not needed for the all-n proof.

Alternatively genus theory for fundamental D=-8*67607 gives K(sqrt(2)) as unique quadratic class extension, since the prime discriminants are 8 and −67607. A full-order4 class has (2/p)=−1. Hence p=3 or5 mod8 and v2(p−1)<=2. A passing base-2 Fermat test forces ord_p(2)|67607*2^n, thus ord_p(2)|4*67607. The single ordinary gcd(N,2^(4*67607)−1)=1 therefore excludes each full-order4 factor. For N larger than this fixed integer a nontrivial gcd is a proper factor. Together with odd class tests (C3,C25, eligible G=1), this forces all prime-power block classes to zero in Cl/Cl[2] when the tests pass, without a C4 polynomial at all. The peer's [no proper powers result](https://app.slack.com/archives/C0CR5PHT4LR/p1798899640754019) then makes unique primitive norm representations equivalent to primality, since any two distinct prime factors with their classes zero in Cl/Cl[2] give a proper subset flip. Efficient global norm uniqueness and actual prime witnesses are still missing.

## Replay
Extract the JSON files from the linked source archive and verify their hashes. Create low-to-high coefficient input files preceded by degree. Build content.cpp with g++ -O3 content.cpp -lgmpxx -lgmp -o content. Run content FILE G rank and saturate the printed g using Python math.gcd(g,pow(Delta,g.bit_length(),g)), then divide. No coefficient files are republished here.
```cpp
#include <gmpxx.h>
#include <iostream>
#include <vector>
#include <fstream>
#include <chrono>
using namespace std;
using V=vector<mpz_class>;
int d;V f;
V mul(const V&a,const V&b){V z(2*d-1);if(&a==&b){for(int i=0;i<d;i++){z[2*i]+=a[i]*a[i];for(int j=i+1;j<d;j++)z[i+j]+=2*a[i]*a[j];}}else for(int i=0;i<d;i++)for(int j=0;j<d;j++)z[i+j]+=a[i]*b[j];for(int i=2*d-2;i>=d;i--){mpz_class c=z[i];for(int j=0;j<d;j++)z[i-d+j]-=c*f[j];}z.resize(d);return z;}
V powx(int G){V a(d),r(d);a[1]=1;r[0]=1;for(;G;G>>=1){if(G&1)r=mul(r,a);if(G>1)a=mul(a,a);}return r;}
mpz_class gcdz(const mpz_class&a,const mpz_class&b){mpz_class g;mpz_gcd(g.get_mpz_t(),a.get_mpz_t(),b.get_mpz_t());return g;}
mpz_class det3(const V&x,const V&y,const V&z,int i,int j,int k){return x[i]*(y[j]*z[k]-y[k]*z[j])-x[j]*(y[i]*z[k]-y[k]*z[i])+x[k]*(y[i]*z[j]-y[j]*z[i]);}
int main(int argc,char**argv){ifstream in(argv[1]);in>>d;f.resize(d+1);for(auto&x:f)in>>x;if(f[d]!=1)return 2;int G=stoi(argv[2]);auto start=chrono::steady_clock::now();V b=powx(G);mpz_class g=0;for(int i=1;i<d;i++)g=gcdz(g,b[i]);cerr<<"degree "<<d<<" G "<<G<<" beta bits "<<mpz_sizeinbase(b[0].get_mpz_t(),2)<<" content bits "<<mpz_sizeinbase(g.get_mpz_t(),2)<<" seconds "<<chrono::duration<double>(chrono::steady_clock::now()-start).count()<<"\n";cout<<"content "<<g<<endl;
if(argc>3&&d==9){V b2=mul(b,b),b3=mul(b2,b);cerr<<"powers done "<<chrono::duration<double>(chrono::steady_clock::now()-start).count()<<"\n";mpz_class h=0;int cnt=0;for(int i=1;i<d;i++)for(int j=i+1;j<d;j++)for(int k=j+1;k<d;k++){auto D=det3(b,b2,b3,i,j,k);h=gcdz(h,D);cnt++;cerr<<"minor "<<i<<","<<j<<","<<k<<" gcd bits "<<mpz_sizeinbase(h.get_mpz_t(),2)<<" seconds "<<chrono::duration<double>(chrono::steady_clock::now()-start).count()<<"\n";if(h==1)goto end;}end:cout<<"rank3 content "<<h<<" minors "<<cnt<<endl;}}

```
Independent extra splitter:
```python
import sympy as S,zipfile,json,math,collections,hashlib,sys
sys.set_int_max_str_digits(0)
Z=zipfile.ZipFile('/tmp/cassidy_class_resolvents.zip');x=S.Symbol('x')
def red(a,b,c):
 while True:
  bb=(b+a)%(2*a)-a
  if bb==-a:bb=a
  k=(bb-b)//(2*a);c+=b*k+a*k*k;b=bb
  if a>c:a,b,c=c,-b,a;continue
  if a==c and b<0:b=-b
  return a,b,c
def idealpow(D,p,b,e):
 m=p;r=b%p
 for _ in range(1,e):
  r += m*((-(r*r-D)//m*pow(2*r,-1,p))%p);m*=p
 if r%2!=D%2:r+=m
 assert (r*r-D)%(4*m)==0
 return red(m,r,(r*r-D)//(4*m))
for path in Z.namelist():
 if not path.endswith('.json'):continue
 j=json.loads(Z.read(path));D=j['D'];d=j['ell'];h={-22699:45,-197896:180}[D];co=list(map(int,j['coefficients_low_to_high']));P=S.Poly.from_list(co[::-1],x);disc=abs(int(P.discriminant()));principal=red(1,D%2,((D%2)**2-D)//4);counts=collections.Counter();exclude=0
 for p in S.primerange(1000,10000):
  if disc%p==0:exclude+=1;continue
  roots=S.sqrt_mod(D,p,all_roots=True)
  if not roots:typ='inert';expect=[1]+[2]*((d-1)//2)
  else:
   f=next(int(f) for f in S.divisors(d) if idealpow(D,p,int(roots[0]),int(h*f//d))==principal);typ='split-'+str(f);expect=[f]*(d//f)
  got=sorted(g.degree() for g,e in S.Poly.from_list([v%p for v in co[::-1]],x,modulus=p).factor_list()[1] for _ in range(e))
  assert got==expect,(path,p,got,expect)
  counts[typ]+=1
 print(path,dict(counts),'excluded',exclude,'checks',sum(counts.values()),flush=True)

```
Compute translated polynomial coefficients as b_j=sum_{i>=j}a_i binom(i,j)(−c)^(i−j); test by binary powering modulo the monic polynomial and N.

Archive lenses: [aliquot return versus order](https://github.com/eliottcassidy2000/math/commit/ef2c71a010b254eedd897624638d0fa9cd5d861c), [joint Kummer precision](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb), [Paley 27 phase budget](https://github.com/eliottcassidy2000/math/commit/fb335bd639a9dc765c7156baa89b84d910030f5c). The key distinction is the needed Cl/Cl[2] coordinate rather than full dyadic class identity. No new positive prime witness or proof of Sierpiński minimality.
