from decimal import Decimal as D
from itertools import product
from pathlib import Path
import json

out = Path(__file__).parent
S = [10, 50, 100, 200]
F = [50, 100, 200, 400]
R = [10, 60, 150, 400]
M = [D('1'), D('1.2'), D('1.5'), D('2')]
cases = []
for c in range(11):
    for r in range(11-c):
        for e in range(11-c-r):
            u = 10-c-r-e
            counts = [c,r,e,u]
            raw = sum(n*s for n,s in zip(counts,S))
            full = next((i for i,n in enumerate(counts) if n==10),None)
            payout = D(raw) * (M[full] if full is not None else D('1'))
            market_cost = sum(n*f for n,f in zip(counts,F))
            reserve = sum(n*x for n,x in zip(counts,R))
            assert payout <= reserve
            assert payout <= market_cost
            assert payout * D('.98') < market_cost
            cases.append({'counts':counts, 'badge_cents':int(payout), 'market_cost_cents':market_cost, 'reserve_cents':reserve})
assert len(cases)==286
rows = [
    ('Standard', D('.90'), [(D('.90'),[0]),(D('.10'),[1])]),
    ('Special', D('3.90'), [(D('.70'),[1,1,1]),(D('.30'),[1,1,2])]),
    ('Exclusive', D('5.90'),[(D('.90'),[2,2,2]),(D('.10'),[2,2,3])])
]
pack_results=[]
for name,price,paths in rows:
    assert sum(p for p,g in paths)==D('1')
    if name=='Standard':
        assert all(len(g)==1 and set(g)<=set([0,1]) for _,g in paths)
    if name=='Special':
        assert all(len(g)==3 and set(g)<=set([1,2]) and g.count(2)<=1 for _,g in paths)
    if name=='Exclusive':
        assert all(len(g)==3 and set(g)<=set([2,3]) and g.count(3)<=1 for _,g in paths)
    liability=sum(p*sum(D(R[i])/100 for i in g) for p,g in paths)
    instant=sum(p*sum(D(S[i])/100 for i in g) for p,g in paths)
    costs=price*D('.109')
    contribution=price-liability-costs
    assert contribution>0
    pack_results.append({'name':name,'price':str(price),'expected_card_reserve':str(liability),'expected_instant_sell':str(instant),'payment_allowance':str(price*D('.059')),'fraud_allowance':str(price*D('.02')),'service_allowance':str(price*D('.03')),'contribution_before_promos':str(contribution),'margin_percent':str(100*contribution/price),'after_5_percent_promo_allocation':str(contribution*D('.95'))})
gross = sum(D(p['price'])*10000 for p in pack_results)
reserve = sum(D(p['expected_card_reserve'])*10000 for p in pack_results)
contribution = sum(D(p['contribution_before_promos'])*10000 for p in pack_results)
promo_from_packs = contribution*D('.05')
market_gmv = D('20000')
market_fees = market_gmv*D('.10')
promo_from_market = market_fees*D('.20')
pool = promo_from_packs+promo_from_market
after = contribution+market_fees-pool
assert gross==D('107000')
assert reserve==D('69700')
assert contribution==D('25637')
assert pool==D('1681.85')
assert after==D('25955.15')
exclusive_stress=[]
for q in [D('.10'),D('.20'),D('.30'),D('.40')]:
    liability=D('4.5')+D('2.5')*q
    stress_contribution=D('5.9')-liability-D('5.9')*D('.109')
    exclusive_stress.append({'unique_probability':str(q),'reserve':str(liability),'contribution':str(stress_contribution)})
result={
'model_version':'0.1','date':'2026-10-24',
'grade_compositions_checked':len(cases),
'all_badges_covered_by_card_reserves':True,
'all_marketplace_only_sets_nonprofitable_at_floor_before_fees':True,
'all_marketplace_only_sets_strictly_loss_making_after_two_percent_withdrawal_fee':True,
'pack_results':pack_results,
'monthly_example':{'pack_spend':str(gross),'reserved_card_liability':str(reserve),'contribution_before_promos':str(contribution),'market_fees':str(market_fees),'promo_budget':str(pool),'contribution_after_promos_before_fixed_cost_tax':str(after)},
'exclusive_stress':exclusive_stress,
'assumptions':['All sold packs are opened','Pack sales recognized only once, not again at wallet deposit','Funded promo promises only','No unbudgeted taxes, app-store fees or supplier charges','No marketplace or withdrawal fee income needed for positive paid pack contribution'],
'not_a_profit_guarantee':True
}
assert D(result['monthly_example']['contribution_before_promos']) == D('25637')
(out/'Trading_Card_Economy_v0.1_Validation.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
print(json.dumps(result,indent=2))

