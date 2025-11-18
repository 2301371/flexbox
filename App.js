import React from "react";
import {ScrollView} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import Flex from "./components/flex";
import FlexDirectionBasics from "./components/flexdirection";
import DirectionLayout1 from "./components/layoutdirection";  
import JustifyContentBasics2 from "./components/justifycontent";  
import AlignItemsLayout3 from "./components/alignitems";  
import AlignSelfLayout4 from "./components/alignself";  
import AlignContent from "./components/aligncontent"; 
import FlexWrapLayout5 from "./components/flexwrap";
import Flexbasis from "./components/flexbasisgrow";
import RowGapAndColumnGap1 from "./components/rowgap";
import WidthHeightBasics2 from "./components/widthandheight"; 
import PositionLayout5 from "./components/position";  


export default function App () {
  return (
    <>
    <SafeAreaView style={{flex: 1}}>
      <ScrollView>
       <Flex />
       <FlexDirectionBasics />
        <DirectionLayout1 />
        <JustifyContentBasics2 />
        <AlignItemsLayout3 />
        <AlignSelfLayout4 />
        <AlignContent />
        <FlexWrapLayout5 />
        <Flexbasis />
        <RowGapAndColumnGap1 />
        <WidthHeightBasics2 />
        <PositionLayout5 />

        
      </ScrollView>
    </SafeAreaView>
    </>
  );
}




