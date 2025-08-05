import React from 'react';
import { Text, View } from 'react-native';
import styles from './styles';

type SectionTripProps = {
  sectionTitle: string;
  children?: React.ReactNode;
};

const SectionTrip: React.FC<SectionTripProps> = ({
  sectionTitle,
  children,
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{sectionTitle}</Text>

      {children}
    </View>
  );
};

export default SectionTrip;
