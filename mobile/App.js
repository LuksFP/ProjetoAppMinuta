import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  SafeAreaView, 
  StatusBar, 
  TouchableOpacity, 
  Switch 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { theme } from './src/theme';
import Header from './src/components/Header';
import Card from './src/components/Card';
import Field from './src/components/Field';
import { 
  EditIcon, 
  CalendarIcon, 
  ClockIcon, 
  TruckIcon, 
  UserIcon, 
  MoneyIcon, 
  ContainerIcon,
  PlusIcon
} from './src/constants/icons';
import EditBottomSheet from './src/components/EditBottomSheet';
import FormInput from './src/components/FormInput';

const STORAGE_KEY = '@frete_log_data';

const DEFAULT_DATA = {
  titulo: 'Registro de Transporte #128',
  info: {
    data: '12/10/2023',
    origem: 'Santos',
    destino: 'Campinas',
    janelaIni: '07:30',
    janelaFim: '16:30',
    tipoTrabalho: "Full Container 40'",
    terminal: 'Terminal de Santos',
    terminalAtivo: true,
    motorista: 'Carlos Silva',
    caminhaoDesc: 'Branco',
    caminhaoPlaca: 'ABC1D23'
  },
  terminais: [
    'Terminal de Santos',
    'Tecon Santos',
    'BTP Santos',
    'Terminal de Paranaguá'
  ],
  valores: {
    tipo: 'Local',
    valorBruto: 4500
  },
  carga: {
    container1: 'TGBU2034567',
    container2: 'TRLU1234567'
  },
  observacoes: 'Viagem tranquila, descarga rápida em Campinas. Carga lacrada.'
};

const brl = (v) => {
  return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

const RATES = { Local: 0.25, Internacional: 0.20 };

export default function App() {
  const [appData, setAppData] = useState(DEFAULT_DATA);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [modalType, setModalType] = useState(null); // 'info', 'valores', 'carga', 'obs', 'titulo'
  const [tempData, setTempData] = useState(null);

  // Load data on startup
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedData = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedData) {
          setAppData(JSON.parse(savedData));
        }
      } catch (e) {
        console.error('Failed to load data', e);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Save data whenever it changes
  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(appData)).catch(e => {
        console.error('Failed to save data', e);
      });
    }
  }, [appData, loading]);

  const openEdit = (type) => {
    setModalType(type);
    setTempData(JSON.parse(JSON.stringify(appData)));
  };

  const saveEdit = () => {
    if (tempData) {
      setAppData(tempData);
    }
    setModalType(null);
  };

  const toggleTerminal = () => {
    setAppData(prev => ({
      ...prev,
      info: { ...prev.info, terminalAtivo: !prev.info.terminalAtivo }
    }));
  };

  const { titulo, info, valores, carga, observacoes } = appData;
  const commissionRate = RATES[valores.tipo] || 0.25;
  const commissionVal = valores.valorBruto * commissionRate;
  const netVal = valores.valorBruto - commissionVal;

  if (loading) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.blueHdr} />
      <Header />
      
      <ScrollView style={styles.content} contentContainerStyle={styles.contentInner}>
        
        <View style={styles.pageTitleRow}>
          <Text style={styles.pageTitle}>{titulo}</Text>
          <TouchableOpacity style={styles.editTitleBtn} onPress={() => openEdit('titulo')}>
            <EditIcon size={17} color={theme.colors.blue} />
          </TouchableOpacity>
        </View>

        {/* CARD: Informações Gerais */}
        <Card title="INFORMAÇÕES GERAIS" onEdit={() => openEdit('info')}>
          <View style={styles.row2col}>
            <Field label="DATA" value={info.data} icon={CalendarIcon} />
            <Field label="TRABALHO" value={`ORIGEM: ${info.origem} →\nDESTINO: ${info.destino}`} />
          </View>

          <View style={styles.row2col}>
            <Field label="JANELA" value={`${info.janelaIni} - ${info.janelaFim}`} icon={ClockIcon} />
            <Field label="TIPO DE TRABALHO" value={info.tipoTrabalho} />
          </View>

          <View style={styles.rowToggle}>
            <Field 
              label="TERMINAL" 
              value={info.terminal} 
              icon={TruckIcon} 
              color={info.terminalAtivo ? theme.colors.blue : theme.colors.labelClr} 
            />
            <Switch
              value={info.terminalAtivo}
              onValueChange={toggleTerminal}
              trackColor={{ false: '#ccc', true: theme.colors.toggleOn }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.row2col}>
            <Field label="MOTORISTA" value={info.motorista} icon={UserIcon} />
            <Field label="CAMINHÃO" value={`${info.caminhaoDesc}/${info.caminhaoPlaca}`} icon={TruckIcon} />
          </View>
        </Card>

        {/* CARD: Valores e Custos */}
        <Card title="VALORES E CUSTOS" onEdit={() => openEdit('valores')}>
          <View style={styles.row2col}>
            <View style={styles.field}>
              <Text style={styles.flabel}>TIPO</Text>
              <View style={[styles.badge, valores.tipo === 'Local' ? styles.badgeLocal : styles.badgeInter]}>
                <Text style={[styles.badgeText, valores.tipo === 'Local' ? styles.badgeTextLocal : styles.badgeTextInter]}>
                  {valores.tipo}
                </Text>
              </View>
            </View>
            <Field label="VALOR BRUTO" value={brl(valores.valorBruto)} icon={MoneyIcon} color={theme.colors.blue} />
          </View>

          <View style={styles.row2col}>
            <Field label="COMISSÃO" value={brl(commissionVal)} subValue={`${(commissionRate * 100).toFixed(0)}%`} />
            <Field label="VALOR LÍQUIDO" value={brl(netVal)} />
          </View>
        </Card>

        {/* CARD: Identificação da Carga */}
        <Card title="IDENTIFICAÇÃO DA CARGA" onEdit={() => openEdit('carga')}>
          <View style={styles.row2col}>
            <Field label="Nº CONTAINER 1" value={carga.container1} icon={ContainerIcon} />
            <Field label="Nº CONTAINER 2" value={carga.container2} />
          </View>
        </Card>

        {/* CARD: Observações */}
        <Card title="OBSERVAÇÕES ADICIONAIS" onEdit={() => openEdit('obs')}>
          <Text style={styles.obsText}>{observacoes}</Text>
        </Card>

        <View style={styles.spacer} />
      </ScrollView>

      {/* EDIT MODAL: Título */}
      <EditBottomSheet
        visible={modalType === 'titulo'}
        title="Editar Título"
        onClose={() => setModalType(null)}
        onSave={saveEdit}
      >
        <FormInput 
          label="Título do Registro" 
          value={tempData?.titulo} 
          onChangeText={(v) => setTempData({...tempData, titulo: v})} 
        />
      </EditBottomSheet>

      {/* EDIT MODAL: Info Geral */}
      <EditBottomSheet
        visible={modalType === 'info'}
        title="Informações Gerais"
        onClose={() => setModalType(null)}
        onSave={saveEdit}
      >
        <FormInput 
          label="Data" 
          value={tempData?.info.data} 
          onChangeText={(v) => setTempData({...tempData, info: {...tempData.info, data: v}})} 
        />
        <View style={styles.row2col}>
          <FormInput 
            label="Origem" 
            value={tempData?.info.origem} 
            onChangeText={(v) => setTempData({...tempData, info: {...tempData.info, origem: v}})} 
          />
          <FormInput 
            label="Destino" 
            value={tempData?.info.destino} 
            onChangeText={(v) => setTempData({...tempData, info: {...tempData.info, destino: v}})} 
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.flabel}>Terminal</Text>
          <View style={styles.terminalList}>
            {tempData?.terminais.map((t, index) => (
              <View key={index} style={styles.terminalItem}>
                <TouchableOpacity 
                  style={styles.terminalItemBtn}
                  onPress={() => setTempData({...tempData, info: {...tempData.info, terminal: t}})}
                >
                  <Text style={[styles.terminalText, tempData?.info.terminal === t && styles.terminalTextActive]}>{t}</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  onPress={() => {
                    const next = [...tempData.terminais];
                    next.splice(index, 1);
                    setTempData({...tempData, terminais: next});
                  }}
                >
                  <CloseIcon size={14} color={theme.colors.danger} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
          <View style={styles.addTerminalRow}>
            <FormInput 
              placeholder="Novo terminal..."
              onChangeText={(v) => tempData.newTerminal = v} // temporary field
            />
            <TouchableOpacity 
              style={styles.btnAddTerminal}
              onPress={() => {
                if (tempData.newTerminal && !tempData.terminais.includes(tempData.newTerminal)) {
                  setTempData({
                    ...tempData, 
                    terminais: [...tempData.terminais, tempData.newTerminal],
                    info: {...tempData.info, terminal: tempData.newTerminal}
                  });
                }
              }}
            >
              <PlusIcon size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.row2col}>
          <FormInput 
            label="Motorista" 
            value={tempData?.info.motorista} 
            onChangeText={(v) => setTempData({...tempData, info: {...tempData.info, motorista: v}})} 
          />
        </View>
      </EditBottomSheet>

      {/* EDIT MODAL: Valores */}
      <EditBottomSheet
        visible={modalType === 'valores'}
        title="Valores e Custos"
        onClose={() => setModalType(null)}
        onSave={saveEdit}
      >
        <Text style={styles.flabel}>Tipo de Transporte</Text>
        <View style={styles.segControl}>
          <TouchableOpacity 
            style={[styles.segBtn, tempData?.valores.tipo === 'Local' && styles.segBtnActive]}
            onPress={() => setTempData({...tempData, valores: {...tempData.valores, tipo: 'Local'}})}
          >
            <Text style={[styles.segBtnText, tempData?.valores.tipo === 'Local' && styles.segBtnTextActive]}>🏠 Local</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.segBtn, tempData?.valores.tipo === 'Internacional' && styles.segBtnActive]}
            onPress={() => setTempData({...tempData, valores: {...tempData.valores, tipo: 'Internacional'}})}
          >
            <Text style={[styles.segBtnText, tempData?.valores.tipo === 'Internacional' && styles.segBtnTextActive]}>🌐 Internacional</Text>
          </TouchableOpacity>
        </View>
        <FormInput 
          label="Valor Bruto (R$)" 
          keyboardType="numeric"
          value={tempData?.valores.valorBruto.toString()} 
          onChangeText={(v) => setTempData({...tempData, valores: {...tempData.valores, valorBruto: parseFloat(v) || 0}})} 
        />
      </EditBottomSheet>

      {/* EDIT MODAL: Carga */}
      <EditBottomSheet
        visible={modalType === 'carga'}
        title="Identificação da Carga"
        onClose={() => setModalType(null)}
        onSave={saveEdit}
      >
        <FormInput 
          label="Nº Container 1" 
          autoCapitalize="characters"
          value={tempData?.carga.container1} 
          onChangeText={(v) => setTempData({...tempData, carga: {...tempData.carga, container1: v}})} 
        />
        <FormInput 
          label="Nº Container 2" 
          autoCapitalize="characters"
          value={tempData?.carga.container2} 
          onChangeText={(v) => setTempData({...tempData, carga: {...tempData.carga, container2: v}})} 
        />
      </EditBottomSheet>

      {/* EDIT MODAL: Obs */}
      <EditBottomSheet
        visible={modalType === 'obs'}
        title="Observações Adicionais"
        onClose={() => setModalType(null)}
        onSave={saveEdit}
      >
        <FormInput 
          label="Observações" 
          multiline
          value={tempData?.observacoes} 
          onChangeText={(v) => setTempData({...tempData, observacoes: v})} 
        />
      </EditBottomSheet>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bg,
  },
  content: {
    flex: 1,
  },
  contentInner: {
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 24,
  },
  pageTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
    paddingHorizontal: 2,
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
    lineHeight: 24,
  },
  editTitleBtn: {
    padding: 5,
  },
  row2col: {
    flexDirection: 'row',
    gap: 8,
  },
  rowToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  field: {
    flex: 1,
    gap: 2,
  },
  flabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: theme.colors.labelClr,
    textTransform: 'uppercase',
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    marginTop: 2,
  },
  badgeLocal: {
    backgroundColor: '#dbeafe',
  },
  badgeInter: {
    backgroundColor: '#f0fdf4',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  badgeTextLocal: {
    color: '#1e40af',
  },
  badgeTextInter: {
    color: '#166534',
  },
  obsText: {
    fontSize: 13.5,
    color: '#444',
    lineHeight: 21,
  },
  spacer: {
    height: 24,
  },
  segControl: {
    flexDirection: 'row',
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#fafafa',
  },
  segBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: theme.colors.border,
  },
  segBtnActive: {
    backgroundColor: theme.colors.blue,
  },
  segBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888',
  },
  segBtnTextActive: {
    color: 'white',
  },
  terminalList: {
    gap: 8,
    marginVertical: 4,
  },
  terminalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  terminalItemBtn: {
    flex: 1,
  },
  terminalText: {
    fontSize: 13.5,
    color: theme.colors.text,
  },
  terminalTextActive: {
    fontWeight: '700',
    color: theme.colors.blue,
  },
  addTerminalRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  btnAddTerminal: {
    width: 42,
    height: 42,
    backgroundColor: theme.colors.blue,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formGroup: {
    gap: 6,
    flex: 1,
  },
});
