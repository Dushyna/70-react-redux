import { useAppDispatch ,useAppSelector} from "store/hooks"
import { Lesson17Wrapper } from "./styles"
import Counter from "components/Counter/Counter"
import { counterActions, counterSelector } from "store/redux/counter/counterSlice";



function Lesson17() {
  const dispatch=useAppDispatch();
  const counter=useAppSelector(counterSelector.counterValue);
  const onPlus=()=>{
    dispatch(counterActions.plus(10))
  };
  const onMinus=()=>{
    dispatch(counterActions.minus(5))
  }


  
  return (
    <Lesson17Wrapper>
      <Counter counter={counter} onPlusClick={onPlus} onMinusClick={onMinus} />
    </Lesson17Wrapper>
  )
}

export default Lesson17