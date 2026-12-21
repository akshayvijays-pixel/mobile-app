import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Seg } from '../ui';
import { useX } from '../i18n';
import Track from './Track';
import SelfCheck from './SelfCheck';
import Symptoms from './Symptoms';
import Learn from './Learn';
import Quiz from './Quiz';
import Visits from './Visits';
import HealthIds from './HealthIds';
import Anc from './Anc';
import DentalHistory from './DentalHistory';
import { SharedRecords } from './Online';
import { useS } from '../strings-sync';

/** A fixed segment bar on top with one scrolling section below. */
function Sectioned<T extends string>({ options, render }: { options: { id: T; label: string }[]; render: (id: T) => React.ReactNode }) {
  const [tab, setTab] = useState<T>(options[0].id);
  return (
    <View style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 12 }}>
        <Seg value={tab} options={options} onChange={setTab} />
      </View>
      <View style={{ flex: 1 }}>{render(tab)}</View>
    </View>
  );
}

const Scroll = ({ children }: { children: React.ReactNode }) => (
  <ScrollView contentContainerStyle={{ padding: 16, paddingTop: 4 }}>{children}</ScrollView>
);

/** Self-check, symptom checker and daily log. */
export function CheckScreen() {
  const x = useX();
  return (
    <Sectioned
      options={[{ id: 'self', label: x.checkSeg.self }, { id: 'symptoms', label: x.checkSeg.symptoms }, { id: 'log', label: x.checkSeg.log }]}
      render={(id) => id === 'self' ? <Scroll><SelfCheck /></Scroll> : id === 'symptoms' ? <Scroll><Symptoms /></Scroll> : <Track />}
    />
  );
}

/** Safety FAQ and myth quiz. */
export function FactsScreen() {
  const x = useX();
  return (
    <Sectioned
      options={[{ id: 'faq', label: x.factsSeg.faq }, { id: 'quiz', label: x.factsSeg.quiz }]}
      render={(id) => id === 'faq' ? <Learn /> : <Scroll><Quiz /></Scroll>}
    />
  );
}

/** Dental history, dental visits, ABHA / MCP IDs and ANC records. */
export function RecordsScreen({ online = false }: { online?: boolean }) {
  const x = useX();
  const s = useS();
  return (
    <Sectioned
      options={[{ id: 'dental', label: x.recordsSeg.dental }, { id: 'visits', label: x.recordsSeg.visits }, { id: 'ids', label: x.recordsSeg.ids }, { id: 'anc', label: x.recordsSeg.anc }, { id: 'shared', label: s.sharedTitle }]}
      render={(id) => id === 'dental' ? <Scroll><DentalHistory /></Scroll> : id === 'visits' ? <Visits /> : id === 'ids' ? <Scroll><HealthIds /></Scroll> : id === 'anc' ? <Scroll><Anc /></Scroll> : <Scroll><SharedRecords online={online} /></Scroll>}
    />
  );
}
