// Compile: g++ -O3 -std=c++17 check.cpp -lgmpxx -lgmp -o check
// First 100 folded squares checked against independent GMP full modulus reduction.
// In progress, no prime or composite outcome claimed by this source.
#include <gmpxx.h>
#include <fstream>
#include <iostream>
#include <cstdio>
#include <string>
#include <chrono>
#include <stdexcept>
using namespace std;
constexpr unsigned long k=22699,n=918118;
void fold(mpz_class& x,const mpz_class& N,mpz_class& z,mpz_class& high,mpz_class& low,mpz_class& quo){
 mpz_mul(z.get_mpz_t(),x.get_mpz_t(),x.get_mpz_t());
 mpz_fdiv_q_2exp(high.get_mpz_t(),z.get_mpz_t(),n);
 mpz_fdiv_r_2exp(low.get_mpz_t(),z.get_mpz_t(),n);
 unsigned long r=mpz_fdiv_q_ui(quo.get_mpz_t(),high.get_mpz_t(),k);
 x=r; mpz_mul_2exp(x.get_mpz_t(),x.get_mpz_t(),n);
 x+=low; x-=quo; if(x<0)x+=N;
}
void save(unsigned long i,const mpz_class& x) {
 ofstream out("progress.tmp");out<<k<<" "<<n<<" "<<i<<"\n"<<x.get_str(16)<<"\n";out.flush();if(!out)throw runtime_error("checkpoint write");out.close();if(rename("progress.tmp","progress.txt"))throw runtime_error("rename");
 cout<<"step "<<i<<" low64 "<<mpz_get_ui(x.get_mpz_t())<<endl;
}
int main(){
 mpz_class N(k);N<<=n;N+=1;
 mpz_class base=3; if(mpz_jacobi(base.get_mpz_t(),N.get_mpz_t())!=-1)throw runtime_error("Jacobi");
 mpz_class x,z,high,low,quo; unsigned long i=0;
 ifstream f("progress.txt");
 if(f){unsigned long kk,nn;string h;f>>kk>>nn>>i>>h;if(!f||kk!=k||nn!=n||i>n-1||x.set_str(h,16)!=0||x<0||x>=N)throw runtime_error("bad checkpoint");}
 else {mpz_powm_ui(x.get_mpz_t(),base.get_mpz_t(),k,N.get_mpz_t());mpz_class y=x;for(unsigned j=0;j<100;j++){fold(x,N,z,high,low,quo);y=y*y%N;if(x!=y)throw runtime_error("fold mismatch");}i=100;save(i,x);}
 auto start=chrono::steady_clock::now();cout<<"starting at "<<i<<" / "<<n-1<<endl;
 for(;i<n-1;){fold(x,N,z,high,low,quo);++i;if(i%1000==0||i==n-1)save(i,x);}
 cout<<"FINAL "<<(x==N-1?"PROTH_PRIME_WITNESS":"COMPOSITE_BASE_3")<<" elapsed "<<chrono::duration<double>(chrono::steady_clock::now()-start).count()<<" sec"<<endl;
}
