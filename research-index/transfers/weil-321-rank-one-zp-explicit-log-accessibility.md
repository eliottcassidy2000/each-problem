# Logarithmic digit certificate for base-p offset accessibility

Chronological receipt 321/5415; manifest index 4966. [Source session](https://github.com/eliottcassidy2000/math/commit/1e25cb70aec303cb6e8515bad610c9e99ddb5f7f).

THM-4610's audited descent rule supplies a finite route from every level-zero integer offset for odd p. The following quantitative bound makes its accessibility explicit. It is not a bound for a typical hitting time.

Write P=p+1 and E=|e|>=2 at debt level zero. If p divides e, digit 0 divides E by p in one step. Otherwise use statement 4's departure digit, zero run, and return digit. The departing A' satisfies 0<|A'| <= (PE-1)/p, on either sign. Let r=v_p(A'); the r zero steps divide |A'| by p^r and the return gives E'=ceil(|A'|/p^(r+1)). The full macro takes r+2 fresh digits. Then
 E'/E <= P/p² + (p²-p-1)/(p² E) <= (p²+p+1)/(2p²) <=13/18.
The p-divisible step satisfies the same upper contraction. Consequently at most J=ceil(log_(18/13) E) macros are needed to reach E=1 or below. The final level-zero unit repair takes at most two digits.

To charge zero runs, when E'>=2, E'/2 <= E'-1 < |A'|/p^(r+1) <= (P/p) E/p^(r+1). Hence r+2 < log_p(E/E') + 1+log_p(2P/p) <= log_p(E/E')+2, since 2P/p <= p for p>=3. For E'=1, p^r<=|A'| <= PE/p, so r+2 <= log_p E + 2+log_p(P/p) <= log_p E+3. A p-divisible step charges exactly log_p(E/E'). Telescoping gives a valid integer budget
 L(E) = ceil(log_p E) + 2 ceil(log_(18/13) E) + 3
for the whole deterministic digit route including the unit repair. For initial E=1 just use the two digits of the source theorem. Because reference Haar digits are fresh uniform, each state (0,e) has absorption probability at least p^(-L(E)) within L(E) steps. This is polynomial in the offset at fixed p and uniform on a bounded bank. It strengthens accessibility, but gives no upper tail for arbitrary levels, no integer-basin classification, and is sign-conjugation invariant.
