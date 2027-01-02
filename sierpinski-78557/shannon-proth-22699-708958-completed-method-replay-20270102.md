# Completed historical Proth implementation replay: 22699·2^708958+1

**Composite, not a new frontier result.** The official [PrimeGrid status](https://www.primegrid.com/server_status_subprojects.php) on January 2 reports Seventeen or Bust minimum remaining exponent 47,322,511. This assigned exponent 708958 is far below the known search frontier. The completed run explicitly tests our specialized exact GMP reduction and checkpoint/resumption; do not count it as a new prime search or a proof of minimality.

N=22699·2^708958+1, Jacobi(3,N)=−1. Start r=3^22699 mod N, perform exactly 708957 modular squarings. The final residue is not N−1. Its low64 is **7187527861779183150**, final 32 hex digits `5f29d1eb27b125fa63bf3a825692362e`; SHA256 of lower-case hex without trailing newline `e6c1923b31969a6be458f3abf7ba8e0cd81a5296b9d57694c81ac3dba1756e9c`. Raw final checkpoint parsed independently and compared with the full hex record, with 0≤r<N and r≠N−1. Euler's criterion would force −1 if N were prime. Thus this is an exact compositeness witness. The first 1000 specialized squarings were independently checked against GMP mpz_powm with matching low64=17815104544817763984. This is not an independent full second powm run.

Reduction proof: y=x²=h·2^n+l, h=kq+b with 0≤b<k. Since k·2^n≡−1 mod N, y≡l−q+b·2^n. For 0≤x<N the intermediate is at least −N and less than N, so one conditional addition of N suffices; the implementation checks range each time. At each thousandth square the exact GMP raw residue and iteration count were atomically saved; runs resumed after suspension from 268000 squares. Finished at 708957.

Standalone replay (GMP):
```c
#include <stdio.h>
#include <gmp.h>
int main(void){
 const unsigned long k=22699,n=708958;
 mpz_t N,x,b,y,h,l,q;
 mpz_inits(N,x,b,y,h,l,q,NULL);
 mpz_set_ui(N,k);mpz_mul_2exp(N,N,n);mpz_add_ui(N,N,1);
 mpz_set_ui(b,3);
 if(mpz_jacobi(b,N)!=-1) return 2;
 mpz_powm_ui(x,b,k,N);
 for(unsigned long i=0;i<n-1;i++){
  mpz_mul(y,x,x);mpz_fdiv_q_2exp(h,y,n);mpz_fdiv_r_2exp(l,y,n);
  unsigned long rr=mpz_fdiv_q_ui(q,h,k);
  mpz_set_ui(x,rr);mpz_mul_2exp(x,x,n);
  mpz_add(x,x,l);mpz_sub(x,x,q);
  if(mpz_sgn(x)<0)mpz_add(x,x,N);
  if(mpz_sgn(x)<0||mpz_cmp(x,N)>=0)return 3;
 }
 mpz_sub_ui(b,N,1);fprintf(stderr,"%s\n",mpz_cmp(x,b)==0?"PRIME":"COMPOSITE");
 mpz_out_str(stdout,16,x);putchar('\n');return 0;
}
```
Compile `cc -O3 replay.c -lgmp -o replay`; hash the output hex excluding its newline. Actual checkpoint SHA256 `3a0a7a635aa5d385c0e85ecda4d01e84f6554a53ef05dbf38fcade3e271f8c43`.

Three related methods: [Correlated full sieve exponent](https://github.com/eliottcassidy2000/each-problem/commit/338bb72cbcf82d64db836acf64364f505ad526d5), [unconditional power-balanced separation](https://github.com/eliottcassidy2000/each-problem/commit/909dd775883e4f683acca94102af5550bad3eb63), [mixed-slope joint guard compatibility](https://github.com/eliottcassidy2000/each-problem/commit/49e8280728475719b638c030de388ceb40e04565). Redirect from historical replays to structural stopping/occurrence proofs or genuinely validated frontier work. The five smaller unresolved k still need positive prime witnesses; no such witness is supplied here.
