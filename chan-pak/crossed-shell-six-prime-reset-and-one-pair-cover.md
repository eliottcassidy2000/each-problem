# Six-prime crossed-shell coverage by a late reset and one extra pair

**Result.** A single strong self-converse tournament realizes every compatible residue modulo 2^a 3^b 5^c 7^d 11^g 13^h, for any nonnegative exponents. The odd shore realizes every odd residue, and the even shore realizes H≡1 mod gcd(4,2^a). With no 2-factor these impose no congruence. This is simultaneous modular coverage, not prescribed absolute Hamilton counts.

The [five-prime packet and independent slot replay](https://github.com/eliottcassidy2000/each-problem/blob/4cbed31231055a1430ef01de51aefccaa07a7f72/chan-pak/crossed-shell-five-prime-independent-full-width-audit.md) provide the founder words, physical shells and the five older lifting guards. The [peer's order-157 stable-image kernel](https://app.slack.com/archives/C0CR5PHT4LR/p1798327550012739) can now be used on a **complete** base bank. A late reset alone leaves 5704 odd and 119 even tuples missing. Taking the union with **one forward pair before the same late reset** closes every missing tuple. No suffix after the reset is needed other than reversible steering, the common forward-pair clock, and the final strong shell.

## 1. The two actual registers

Put M=64·9·25·7·11 and N=2M. Use g(r)=(r−1)!f(r) for r=1,…,11, modulo N. For a shift d>0 from the shell table, the coefficient is divisible by r(r+1)…(r+d−1); for smaller shifts the factorial ratio is integral. The coefficient identity can be checked on the finite rows needed here, including outgoing shifts from r=10,11. For r≥12 the exact g(r) vanishes modulo N, since N divides 11!. So these eleven coordinates obey a closed linear update; dividing g(3) by two recovers f(3) mod M. All updates are actual physical pair/shell operations.

At 13 use f(1),…,f(6) mod 13. Indeed f(r) is an integral polynomial in r: covers with k nonempty slots contribute an integer count of unlabeled path families times r(r−1)…(r−k+1). Also f(−r)=(-1)^n f(r): in commuting square-zero vertex variables the slot series is (1+P(X))^r and the identity (1+P(X))(1+P(−X))=1 follows from the [complementary arc determinant ratio](https://github.com/eliottcassidy2000/each-problem/blob/9a4fecca9604d463280179d78a21a7c599c7cbae/chan-pak/pinned-module-heat-even-cancellation-and-quintet-pole-correction.md). For a nonempty core f(0)=0. Thus the 13 ordinary evaluation residues are reconstructed from six, with the named parity sign. The replay constructs the local matrices separately from the raw shell rows.

## 2. Reset and steer without changing the older register

Use the pair of generators A,S3 on the odd shore and A,B on the even. Let
```
U = ∏_(p^a||N) p^(121a) · |GL_11(F_p)|,
L = |GL_6(F_13)|,       K = U L.
```
An automorphism of any submodule of the old free module has order dividing U. Locally its reduction acts in dimension ≤11. The kernel of reduction consists of I+B with B taking the module into p times itself, hence is a p-group of cardinal at most p^(121a). Thus all stable orders divide U. There is no factor 157 in U: for each p in {2,3,5,7,11}, p^j≠1 mod 157 for 1≤j≤11. Also 157 is prime, and occurs exactly once in L.

Start E=I on the old register and replace it by (EGE)^K on a letter G when this changes E. A power eventually stabilizes on a finite image; the chain length is bounded by log₂|N^11| (equivalently 11 log₂ N), and K is greater. The exponent kills the stable automorphism, so each new E is idempotent with image inside the previous one. Every reset word acts identically on the 13 register because its generators are invertible there and K is a multiple of L. The replay obtains changes A,S3 on odd and A,B,A on even, then verifies both fixpoint tests. Each sandwich letter EGE therefore acts as a permutation on im E and is literally attainable by a positive word.

Use chronological words 101001011 (odd) and 10011001011110111 (even), with 0 denoting A and 1 the other letter, sandwiched by E. Their 13 matrices W have V=W^(L/157) of exact order 157. On the old stable image, raising a sandwich word to U kills its action. To obtain V with old action trivial, raise the physical word to U(L/157)j with Uj≡1 mod157, 1≤j<157. Conjugate V by either sandwich generator: that generator's inverse on the product register is a positive power, since it is a permutation of a finite set. The three kernel generators thus act trivially on the entire old image. A direct BFS from e₁ has 4,826,808 vertices on each shore, exhausting all nonzero profiles. Since the generators are invertible and finite, from any nonzero profile one can reach any other.

## 3. Closing the projected bank and the thirteenth guard

Every one of the 53,391 odd and 8229 even founders in the pinned library has nonzero 13 profile by direct evaluation. A or E does not change nonzeroness there. Independently evaluate the entire five-prime base bank from E(founder) and E(A(founder)), scanning all five final shells and all 60 common phases. Results:
```
shore             late E only         new tuples with A then E      union
odd                  548696                     5704               554400
even                 277081                      119               277200
```
For each target retain any found founder, reset variant, phase and shell. This is the important difference from resetting the initial seed: there is no further noninvertible suffix between the reset and the end of the steering. The old five target residues and their unit guards are unchanged by steering.

Fix the old phase e. The final three coefficients have forms A=a₀f(1), B=a₁f(2), C=a₂f(3), with the five physical shell coefficient triples given in the linked replay. Over F13 all entries of these triples are nonzero. The exponent class mod6 is already locked by mod2 and mod3. Increments of six give
```
(4^6−1)/13 ≡ 3,   (9^6−1)/13 ≡ 8   (mod 13).
```
Choose the steered profile to have f(2)=1, f(3)=0 modulo 13, and solve uniquely for f(1) in A+B4^e+C9^e=r₁₃. This profile is nonzero regardless of the target. Its 13 derivative 3B4^e+8C9^e is nonzero. Binomial lifting now gives one class mod13^(h−1), independent of the earlier prime-power periods; ordinary CRT chooses the same exponent s for all six primes. Enlarge small requests to at least the finite base, and choose s sufficiently large to discard 4^s in the dyadic chart and 9^s in the ternary chart exactly as in the five-prime proof. The last shell then makes the actual tournament strong throughout. Steering preserved the older **base** registers and their slope guards, not arbitrary higher residues of a previously chosen tournament; those are lifted after steering.

## 4. Reproduce both checks

First use `replay.py` from the five-prime audit on the SHA-pinned packet. That produces `matrix` (raw literal shift coefficients) and `words1.txt`, `words2.txt`. Run the following as `reset.py` in the same scratch directory, then compile the C++ replay as `g++ -std=c++17 -O3 six.cpp -o six && ./six`. The first program derives the resets and 13 matrices from literal coefficients, and the second checks the kernel orbits and all projected tuples. No original packet program is executed.

```python
from math import prod, factorial
from pathlib import Path
N=2*64*9*25*7*11
P=[2,3,5,7,11]
for p in P:
    assert all(pow(p,i,157)!=1 for i in range(1,12))
def gl(p,d):return prod(p**d-p**i for i in range(d))
U=prod(p**(121*a)*gl(p,11) for p,a in zip(P,[7,2,2,1,1]))
assert U%157
L=gl(13,6);K=U*L
def eye(d):return [[int(i==j) for j in range(d)] for i in range(d)]
def mul(a,b,m):return [[sum(x*y for x,y in zip(r,c))%m for c in zip(*b)] for r in a]
def power(a,e,m):
    z=eye(len(a))
    while e:
        if e&1:z=mul(z,a,m)
        a=mul(a,a,m);e//=2
    return z
raw=list(map(int,Path('matrix').read_text().split()))
def c(o,r,d):return raw[(o*115+r-1)*6+d+3]
T=[]
for o in range(10):
    W=[[0]*11 for _ in range(11)]
    for i in range(11):
        for d in range(-3,3):
            j=i+d
            if 0<=j<11:
                m=c(o,i+1,d)*factorial(i)
                assert m%factorial(j)==0
                W[i][j]=(m//factorial(j))%N
    T.append(W)
def m13(o,side):
    a=[[0]*6 for _ in range(6)]
    for i in range(6):
        for d in range(-3,3):
            j=(i+1+d)%13;k=c(o,i+1,d)
            if j>6:j=13-j;k*=(-1)**side
            if j:a[i][j-1]=(a[i][j-1]+k)%13
    return a
EE=[]; Q=[]; kernels=[]
for side,Wstr,other in [(1,'101001011',5),(2,'10011001011110111',1)]:
    A,B=T[0],T[other]; E=eye(11); trace=[]
    while True:
        for i,G in enumerate((A,B)):
            X=power(mul(mul(E,G,N),E,N),K,N)
            if X!=E:
                assert mul(X,X,N)==X and mul(E,X,N)==X and mul(X,E,N)==X
                E=X;trace.append(i);break
        else:break
    assert trace==([0,1] if side==1 else [0,1,0])
    EE.append(E)
    Z=[m13(o,side) for o in range(10)];Q.extend(Z);G=[Z[0],Z[other]]
    assert all(power(a,L,13)==eye(6) for a in G)
    W=eye(6)
    for x in Wstr:W=mul(G[int(x)],W,13)
    V=power(W,L//157,13)
    assert V!=eye(6) and power(V,157,13)==eye(6)
    kernels.extend([V]+[mul(mul(g,V,13),power(g,L-1,13),13) for g in G])
def write(name,matrices):
    Path(name).write_text('\n'.join(' '.join(map(str,r)) for a in matrices for r in a)+'\n')
write('matrix13',T+EE);write('six13',Q);write('kernel13',kernels)
```

```cpp

#include <bits/stdc++.h>
using namespace std;
using I=long long;
constexpr I M=64*9*25*7*11,N=2*M;
using Vec=array<I,11>;using Mat=array<Vec,11>;
Mat T[10],E[2];int Q[2][10][6][6];I p4[60],p9[60];
int C0[5]={-11,-5,-5,-1,-1},C1[5]={5,7,4,4,5},C2[5]={4,2,2,2,2};
I rem(I a,I m){return (a%m+m)%m;}
Vec applyM(const Mat &a,const Vec&b){Vec y{};for(int i=0;i<11;i++){I t=0;for(int j=0;j<11;j++)if(a[i][j])t+=a[i][j]*b[j];y[i]=t%N;}return y;}

int X[2][3][6][6];
constexpr int n13=2197,n6=n13*n13;
void orbit(int side){
 static vector<array<int,3>> digit(n13);
 static vector<unsigned short> plus(n6);
 for(int j=0;j<n13;j++)digit[j]={j%13,(j/13)%13,j/169};
 for(int i=0;i<n13;i++)for(int j=0;j<n13;j++)
   plus[i*n13+j]=(digit[i][0]+digit[j][0])%13+13*((digit[i][1]+digit[j][1])%13)+169*((digit[i][2]+digit[j][2])%13);
 unsigned short z[3][2][2][n13]={};
 for(int o=0;o<3;o++)for(int h=0;h<2;h++)for(int v=0;v<n13;v++){
  int w[6]={};
  for(int i=0;i<6;i++)for(int j=0;j<3;j++)w[i]=(w[i]+X[side][o][i][3*h+j]*digit[v][j])%13;
  for(int j=0;j<2;j++)z[o][h][j][v]=w[3*j]+13*w[3*j+1]+169*w[3*j+2];
 }
 vector<int> q;q.reserve(n6);q.push_back(1);vector<char> seen(n6);seen[1]=1;
 for(size_t i=0;i<q.size();i++){
   int a=q[i]%n13,b=q[i]/n13;
   for(int o=0;o<3;o++){
    int w=plus[n13*z[o][0][0][a]+z[o][1][0][b]]+n13*plus[n13*z[o][0][1][a]+z[o][1][1][b]];
    if(!seen[w]){seen[w]=1;q.push_back(w);}
   }
 }
 assert(q.size()==n6-1);cout<<"shore "<<side+1<<" nonzero orbit "<<q.size()<<endl;
}

int main(){
 ifstream ks("kernel13");for(auto& sh:X)for(auto& op:sh)for(auto& r:op)for(auto& x:r)ks>>x;assert(ks.good());orbit(0);orbit(1);
 ifstream q("six13");for(auto& sh:Q)for(auto& op:sh)for(auto& r:op)for(auto& x:r)q>>x;assert(q.good());
 ifstream mat("matrix13");for(auto &op:T)for(auto&r:op)for(I&x:r)mat>>x;for(auto& op:E)for(auto&r:op)for(I&x:r)mat>>x;
 for(int e=0,x=1,y=1;e<60;e++,x=(I)x*4%M,y=(I)y*9%M){p4[e]=x;p9[e]=y;}
 for(int side=1;side<=2;side++){
  ifstream ws(side==1?"words1.txt":"words2.txt");string w;vector<int> words;
  int step=2*side, target=64/step*9*25*7*11;
  vector<unsigned char> late(target),prefix(target),orig(target);
  Vec seed{};for(int r=1,s=1;r<=11;s=(I)s*r%N,r++){seed[r-1]=(I)s*(side==1?r:r*r)%N;}
  int c=0; vector<Vec> stored;
  auto want=[&](const Vec&f,vector<unsigned char>& bank){int n=0;assert(f[2]%2==0);
    for(int j=0;j<5;j++){
     I A=C0[j]*f[0],B=C1[j]*f[1],C=C2[j]*(f[2]/2);
     if(rem(C,4)!=2&&rem(C,8)!=4)continue;
     if(!(B%3)||!(B%11)||!((3*B+C)%5))continue;
     for(int e=0;e<60;e++){
      if(!((2*B*p4[e]+6*C*p9[e])%7))continue;
      int r2=rem(A+C*p9[e],64); if(r2%step!=1)continue;
      I H=A+B*p4[e]+C*p9[e]; int k=(((r2/step*9+rem(A+B*p4[e],9))*25+rem(H,25))*7+rem(H,7))*11+rem(H,11);
      n+=!bank[k];bank[k]=1;
     }
    }return n;};
  while(getline(ws,w)){
   Vec f=seed,p=applyM(E[side-1],seed);array<int,6> z;
   for(int i=0;i<6;i++)z[i]=(side==1?(i+1):(i+1)*(i+1))%13;
   for(char d:w){int o=d-'0';f=applyM(T[o],f);p=applyM(T[o],p);array<int,6> y{};
    for(int i=0;i<6;i++)for(int j=0;j<6;j++)y[i]=(y[i]+Q[side-1][o][i][j]*z[j])%13;z=y;}
   want(f,orig);c++;
   if(accumulate(z.begin(),z.end(),0)==0)continue;
   want(applyM(E[side-1],f),late);want(p,prefix);stored.push_back(f);
  }
 
  int latecount=accumulate(late.begin(),late.end(),0); 
  for(int x=0;x<1;x++){
     int add=0;for(const auto &f:stored)add+=want(applyM(E[side-1],applyM(T[x],f)),late);
     latecount+=add;cout<<side<<" extension "<<x<<" "<<add<<" "<<latecount<<endl;
     if(latecount==target)break;
  } 
  assert(latecount==target);
  int no=0,nl=0,np=0,nn=0;
  for(int j=0;j<target;j++){no+=orig[j];nl+=late[j];np+=prefix[j];nn+=late[j]||prefix[j];}
  cout<<side<<" "<<c<<" nonzero "<<stored.size()<<" target "<<target<<" "<<no<<" "<<nl<<" "<<np<<" "<<nn<<endl;
  for(const auto *b:{&late,&prefix}){map<int,int> by;for(int j=0;j<target;j++)if(!(*b)[j])by[(j/(11*7*25))%9]++;for(auto [r,n]:by)cout<<r<<":"<<n<<" ";cout<<endl;}
 }
}

```

Archive lenses: [Fricke class-number residues](https://github.com/eliottcassidy2000/math/commit/ba05296460c77be67cd539aa4b7c57712d5ec24b) keep coupled endpoint congruences before lifting; [radix-independent rapidity](https://github.com/eliottcassidy2000/math/commit/aa45aa11b0e5714313816dd48625fc6582bf803c) separates the algebraic register from its specific clock; [hidden nonport matchings](https://github.com/eliottcassidy2000/math/commit/f98178250018f806c1c6c10d370d4fc6c16f2e2a) warn that identical boundary data need not preserve a circuit without checking its interior. Here the late reset and the extra forward pair are checked on the same physical founder library. A natural next target is an independence or coverage theorem uniformly in the prime rather than another named register. No absolute Chan–Pak claim.
