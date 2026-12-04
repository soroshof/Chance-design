from decimal import Decimal as D, ROUND_FLOOR
from pathlib import Path
import json

root=Path(__file__).parent
reserve={'Common':D('.10'),'Rare':D('.60'),'Elite':D('1.50'),'Unique':D('4.00')}
instant={'Common':D('.10'),'Rare':D('.50'),'Elite':D('1.00'),'Unique':D('2.00')}
chest_counts={'Common':820,'Rare':150,'Elite':25,'Unique':5}
assert sum(chest_counts.values())==1000
chest_reserve=sum(reserve[g]*n for g,n in chest_counts.items())
chest_instant=sum(instant[g]*n for g,n in chest_counts.items())
assert chest_reserve==D('229.50')
assert chest_instant==D('192.00')
channels=[
('Onboarding',{'Common':1000},0),
('Activity chest',chest_counts,0),
('Collection milestone',{'Rare':200},0),
('Elite skill challenge',{'Elite':100},0),
('Unique journey',{'Unique':25},0),
('Matured referrals',{'Common':400},0),
('Completion credits',{},117)]
totals={g:0 for g in reserve}
details=[]
liability=D(0)
for name,counts,credits in channels:
    cost=sum(reserve[g]*n for g,n in counts.items())+D(credits)
    liability+=cost
    for g,n in counts.items():totals[g]+=n
    details.append({'channel':name,'cards':counts,'credits':credits,'reserve':str(cost)})
assert totals=={'Common':2220,'Rare':350,'Elite':125,'Unique':30}
assert sum(totals.values())==2725
assert liability==D('856.50')
pool=D('1681.85')
ops=(pool*D('.10')).quantize(D('.01'),rounding=ROUND_FLOOR)
contingency=(pool*D('.20')).quantize(D('.01'),rounding=ROUND_FLOOR)
reward_capacity=pool-ops-contingency
unused=reward_capacity-liability
assert ops==D('168.18')
assert contingency==D('336.37')
assert reward_capacity==D('1177.30')
assert unused==D('320.80')
assert ops+contingency+liability+unused==pool
sponsors=[]
for g,payment,cost in [('Common',D('.20'),D('.03')),('Rare',D('.80'),D('.10')),('Elite',D('2.00'),D('.20')),('Unique',D('5.50'),D('.50'))]:
    margin=payment-reserve[g]-cost
    assert margin>0
    sponsors.append({'grade':g,'settled_sponsor_receipt':str(payment),'reward_reserve':str(reserve[g]),'other_cost':str(cost),'contribution':str(margin)})
profile_month=D('.30')+D('.60')+D('1.00')
profile_season=3*profile_month+D('1.50')+D('4.00')
assert profile_month==D('1.90')
assert profile_season==D('11.20')
ratios={g:float(D(n)/1000) for g,n in chest_counts.items()}
result={
'date':'2026-10-24','version':'0.1',
'reserve_per_card':{g:str(v) for g,v in reserve.items()},
'fixed_activity_pool':{'counts':chest_counts,'initial_probabilities':ratios,'total_cards':1000,'reserve':str(chest_reserve),'instant_sale_only':str(chest_instant),'reserve_per_reward_average':str(chest_reserve/1000),'independent_draw_worst_case_for_1000':str(reserve['Unique']*1000)},
'monthly_example':{'funded_pool':str(pool),'operations':str(ops),'contingency':str(contingency),'reward_capacity':str(reward_capacity),'promised_reward_reserves':str(liability),'uncommitted_reward_budget':str(unused),'total_cards':sum(totals.values()),'cards_by_grade':totals,'completion_credits':117,'channels':details},
'sponsor_examples':sponsors,
'universal_entitlement_stress':{'monthly_bundle':str(profile_month),'ninety_day_maximum_per_user':str(profile_season),'fifty_thousand_monthly_bundles':str(profile_month*50000)},
'notes':['Initial fixed-pool grade shares are not a permanent independent RNG probability','All cashable reward grades use identical base values regardless of origin','All offered missions require precommitted reserve','Counts assume nonoverlapping valid award slots and checked user caps','Operational estimates do not establish demand or incremental profitability']}
(root/'Trading_Card_Giveaway_v0.1_Validation.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
print(json.dumps(result,indent=2))

