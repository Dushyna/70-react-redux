import Button from "components/Button/Button";
import { ButtonWrapper } from "components/Counter/styles";
import { AdviceRandomizerWrapper, AdvicesContainer, AdviceText, Error } from "./styles";
import Spinner from "components/Spinner/Spinner";
import { useAppDispatch, useAppSelector } from "store/hooks";
import { adviceRandomizerActions, adviceRandomizerSelectors } from "store/redux/adviceRandomize/adviceRandomizeSlice";
import { v4 } from "uuid";

function AdviceRandomizer(){
const {data, error,status}=useAppSelector(adviceRandomizerSelectors.adviceData);
const dispatch=useAppDispatch();

const getAdvice=()=>{
    dispatch(adviceRandomizerActions.getAdvice())
};

const advices=data.map((advice)=>{
    return <AdviceText key={v4()}>{advice}</AdviceText>
});

const deleteAdvices=()=>{
    dispatch(adviceRandomizerActions.deleteAdvice())
};

    return(
        <AdviceRandomizerWrapper> 
            <ButtonWrapper>
             {status!=='loading' &&
                <Button name="Get advice" onClick={getAdvice} />
              ||
              status==='loading' &&
                <Button name="Get advice" onClick={getAdvice} disabled />
             }   
            </ButtonWrapper>
            {status === 'loading' && <Spinner/>}
            <AdvicesContainer>
              <AdviceText>{advices}</AdviceText>
            </AdvicesContainer>
            { status=== 'error' && <Error>{error}</Error>}
           {status==='success' && 
            <ButtonWrapper>
           <Button name="Delete All Advices" onClick={deleteAdvices}/>
           </ButtonWrapper>}
 
        </AdviceRandomizerWrapper>
    )
}
export default AdviceRandomizer