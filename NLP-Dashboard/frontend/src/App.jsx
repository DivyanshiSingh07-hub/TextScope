import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import InputSection from './components/InputSection';
import OverviewStats from './components/OverviewStats';
import EntitiesView from './components/EntitiesView';
import RelationshipsView from './components/RelationshipsView';
import POSTaggingView from './components/POSTaggingView';
import POSDistributionView from './components/POSDistributionView';
import LemmatizationView from './components/LemmatizationView';
import StemmingView from './components/StemmingView';
import MorphologyView from './components/MorphologyView';
import DependenciesView from './components/DependenciesView';
import StopwordsView from './components/StopwordsView';
import ChartsSection from './components/ChartsSection';
import { analyzeText, uploadFile, checkHealth } from './services/api';
import { AlertCircle, FileText, CheckCircle2 } from 'lucide-react';

const DEFAULT_SAMPLE_TEXT = "Apple Inc. was founded by Steve Jobs, Steve Wozniak, and Ronald Wayne in April 1976 in Los Altos, California. The company designs, develops, and sells consumer electronics and software worldwide. He was walking swiftly through the campus.";

export default function App() {
  const [text, setText] = useState(DEFAULT_SAMPLE_TEXT);
  const [activeTab, setActiveTab] = useState('overview');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [uploadedFileInfo, setUploadedFileInfo] = useState(null);

  // Initial analysis on load
  useEffect(() => {
    handleAnalyze(DEFAULT_SAMPLE_TEXT);
  }, []);

  const handleAnalyze = async (inputText = text) => {
    if (!inputText || !inputText.trim()) {
      setError("Please enter some text!");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const result = await analyzeText(inputText);
      if (result.error) {
        setError(result.error);
      } else {
        setData(result);
      }
    } catch (err) {
      setError(err.message || 'An error occurred during NLP analysis.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileUpload = async (file) => {
    setIsAnalyzing(true);
    setError(null);
    setUploadedFileInfo({ name: file.name, type: file.name.split('.').pop() });

    try {
      const result = await uploadFile(file);
      if (result.error) {
        setError(result.error);
      } else {
        setData(result);
        if (result.raw_text) {
          setText(result.raw_text);
        }
      }
    } catch (err) {
      setError(err.message || 'File processing and NLP analysis failed.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getActiveTabTitle = () => {
    switch (activeTab) {
      case 'overview': return 'Dashboard Overview';
      case 'entities': return 'Named Entity Recognition & Visualizer';
      case 'relationships': return 'Entity Relationships';
      case 'pos': return 'Part-of-Speech Tagging';
      case 'pos-distribution': return 'POS Distribution Charts';
      case 'lemmatization': return 'Lemmatization & Canonical Forms';
      case 'stemming': return 'Stemming (Porter) Analysis';
      case 'morphology': return 'Morphological Inflections';
      case 'dependencies': return 'Dependency Parsing (style="dep")';
      case 'stopwords': return 'Stopword Analysis';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onAnalyzeAll={() => handleAnalyze(text)}
        isAnalyzing={isAnalyzing}
        data={data}
      />

      {/* Main Content Area */}
      <div className="main-content">
        <Header activeSectionTitle={getActiveTabTitle()} />

        <main className="content-body">
          {/* Top Input Zone - Always accessible or in overview */}
          <InputSection
            text={text}
            setText={setText}
            onAnalyze={() => handleAnalyze(text)}
            onFileUpload={handleFileUpload}
            isAnalyzing={isAnalyzing}
            uploadedFileInfo={uploadedFileInfo}
          />

          {/* Error Alert */}
          {error && (
            <div className="alert-box alert-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {/* Tab Views */}
          {data && (
            <>
              {activeTab === 'overview' && (
                <>
                  <OverviewStats stats={data.statistics} />
                  <ChartsSection
                    posDistribution={data.pos_distribution}
                    stopwordsDistribution={data.stopwords_distribution}
                    entityCounts={data.entity_counts}
                    lemmaFrequencies={data.lemma_frequencies}
                  />
                  <EntitiesView
                    entities={data.entities}
                    entityVisualization={data.entity_visualization}
                    entityCounts={data.entity_counts}
                  />
                  <DependenciesView dependencies={data.dependencies} />
                </>
              )}

              {activeTab === 'entities' && (
                <EntitiesView
                  entities={data.entities}
                  entityVisualization={data.entity_visualization}
                  entityCounts={data.entity_counts}
                />
              )}

              {activeTab === 'relationships' && (
                <RelationshipsView
                  relationships={data.relationships}
                  entities={data.entities}
                />
              )}

              {activeTab === 'pos' && (
                <POSTaggingView tokens={data.tokens} />
              )}

              {activeTab === 'pos-distribution' && (
                <POSDistributionView posDistribution={data.pos_distribution} />
              )}

              {activeTab === 'lemmatization' && (
                <LemmatizationView
                  tokens={data.tokens}
                  lemmaFrequencies={data.lemma_frequencies}
                />
              )}

              {activeTab === 'stemming' && (
                <StemmingView stemming={data.stemming} />
              )}

              {activeTab === 'morphology' && (
                <MorphologyView morphology={data.morphology} />
              )}

              {activeTab === 'dependencies' && (
                <DependenciesView dependencies={data.dependencies} />
              )}

              {activeTab === 'stopwords' && (
                <StopwordsView
                  stopwordsData={data.stopwords_data}
                  stopwordsDistribution={data.stopwords_distribution}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
